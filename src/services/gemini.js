const API_KEY = import.meta.env.VITE_API_KEY;
const PRIMARY_MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-3.5-flash-lite";

const FALLBACK_MODELS = [
  PRIMARY_MODEL,
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.8-flash",
  "gemini-4-hydrogen",
].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

const REQUEST_TIMEOUT_MS = 25000;

function extractPartsText(payload) {
  return (
    payload?.candidates?.[0]?.content?.parts
      ?.filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("") || ""
  );
}

/**
 * Streams response chunks live from Gemini SSE API (:streamGenerateContent?alt=sse)
 * with automatic model fallback and AbortSignal support.
 * Returns the full text string, or null if no API key is configured.
 */
export async function streamGeminiReply(conversation, onDelta, externalSignal) {
  if (!API_KEY || API_KEY === "your_gemini_api_key_here") {
    return null;
  }

  const contents = conversation
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    }));

  let lastErr = null;
  for (const model of FALLBACK_MODELS) {
    if (externalSignal?.aborted) {
      const e = new Error("Stopped");
      e.name = "UserAbortError";
      throw e;
    }

    const controller = new AbortController();
    let timedOut = false;
    const onAbort = () => controller.abort();
    externalSignal?.addEventListener("abort", onAbort, { once: true });
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents }),
          signal: controller.signal,
        }
      );

      if (res.ok) {
        if (!res.body) {
          const data = await res.json();
          const full = extractPartsText(data).trim();
          if (full) {
            onDelta?.(full);
            return full;
          }
          throw new Error("Empty model response.");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";
        let assembled = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newlineIdx;
          while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
            const line = buffer.slice(0, newlineIdx).trim();
            buffer = buffer.slice(newlineIdx + 1);
            if (!line.startsWith("data:")) continue;
            const rawJson = line.slice(5).trim();
            if (!rawJson || rawJson === "[DONE]") continue;
            try {
              const parsed = JSON.parse(rawJson);
              const chunkText = extractPartsText(parsed);
              if (chunkText) {
                assembled += chunkText;
                onDelta?.(chunkText);
              }
            } catch {
              // Skip incomplete or malformed SSE JSON frame
            }
          }
        }

        const tail = buffer.trim();
        if (tail.startsWith("data:")) {
          const rawJson = tail.slice(5).trim();
          if (rawJson && rawJson !== "[DONE]") {
            try {
              const parsed = JSON.parse(rawJson);
              const chunkText = extractPartsText(parsed);
              if (chunkText) {
                assembled += chunkText;
                onDelta?.(chunkText);
              }
            } catch {
              // Ignore trailing partial line
            }
          }
        }

        if (assembled.trim()) return assembled.trim();
        throw new Error("Empty model response.");
      }

      const body = await res.json().catch(() => null);
      lastErr = new Error(body?.error?.message || `HTTP ${res.status}`);
      if (res.status !== 503 && res.status !== 429 && res.status !== 404) {
        throw lastErr;
      }
    } catch (err) {
      if (err?.name === "AbortError") {
        if (externalSignal?.aborted && !timedOut) {
          const e = new Error("Stopped");
          e.name = "UserAbortError";
          throw e;
        }
        lastErr = new Error(`${model} timed out`);
        continue;
      }
      throw err;
    } finally {
      clearTimeout(timer);
      externalSignal?.removeEventListener("abort", onAbort);
    }
  }

  throw lastErr || new Error("Unable to reach Gemini models.");
}
