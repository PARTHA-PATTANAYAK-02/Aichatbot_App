import {
  createElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronUpIcon,
  CircleStopIcon,
  CodeXmlIcon,
  CommandIcon,
  CopyIcon,
  GithubIcon,
  GlobeIcon,
  LayersIcon,
  MenuIcon,
  MessageSquareIcon,
  MicIcon,
  MicOffIcon,
  MoonStarIcon,
  PaletteIcon,
  PanelLeftCloseIcon,
  PaperclipIcon,
  PlusIcon,
  RotateCcwIcon,
  SendHorizontalIcon,
  SunIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  Trash2Icon,
  TwitterIcon,
  UserRoundIcon,
  XIcon,
  ZapIcon,
} from "@animateicons/react/lucide";

// ---------------------------------------------------------------------------
// API & Storage Config
// ---------------------------------------------------------------------------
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
const REQUEST_TIMEOUT_MS = 15000;

const STORAGE_CHATS_KEY = "novi_studio_chats_v1";
const STORAGE_DARK_KEY = "novi_studio_dark_v1";
const STORAGE_ACCENT_KEY = "novi_studio_accent_v1";
const MAX_CHATS = 12;

// ---------------------------------------------------------------------------
// 4 Live Accent Themes (UI_THEMES)
// ---------------------------------------------------------------------------
const UI_THEMES = {
  obsidian: {
    id: "obsidian",
    name: "Obsidian",
    dotStyle: "linear-gradient(135deg, #22d3ee, #6366f1)",
    dotRing: "ring-cyan-400",
    headingGradient: "from-cyan-300 via-indigo-400 to-cyan-200",
    headingGradientLight: "from-cyan-600 via-indigo-600 to-sky-700",
    buttonGradient: "linear-gradient(135deg, #06b6d4, #6366f1)",
    borderGradient: "linear-gradient(120deg, #22d3ee, #6366f1, #38bdf8, #22d3ee)",
    beamColor1: "#22d3ee",
    beamColor2: "#818cf8",
    auroraTopDark: "radial-gradient(circle, rgba(34,211,238,0.18), rgba(99,102,241,0.15) 55%, transparent 78%)",
    auroraBottomDark: "radial-gradient(circle, rgba(99,102,241,0.16), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(6,182,212,0.16), rgba(99,102,241,0.14) 55%, transparent 78%)",
    auroraBottomLight: "radial-gradient(circle, rgba(99,102,241,0.10), transparent 72%)",
    pillDot: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
    iconTextDark: "text-cyan-300",
    iconTextLight: "text-indigo-600",
    activeRowDark: "border-cyan-400/40 bg-cyan-500/10 text-white",
    activeRowLight: "border-indigo-300 bg-indigo-50 text-slate-900",
    inlineCodeDark: "border-cyan-400/30 bg-cyan-950/75 text-cyan-200",
    inlineCodeLight: "border-indigo-300 bg-indigo-100/90 text-indigo-950",
    userBgDark: "linear-gradient(135deg, rgba(16, 38, 62, 0.48) 0%, rgba(34, 28, 72, 0.44) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(224, 242, 254, 0.62) 0%, rgba(224, 231, 255, 0.58) 100%)",
    aiBgDark: "linear-gradient(165deg, rgba(24, 30, 46, 0.48) 0%, rgba(12, 16, 26, 0.54) 100%)",
    aiBgLight: "linear-gradient(165deg, rgba(255, 255, 255, 0.68) 0%, rgba(241, 245, 249, 0.56) 100%)",
    quoteDark: "border-cyan-400 bg-cyan-500/10 text-zinc-100",
    quoteLight: "border-indigo-500 bg-indigo-50 text-slate-900",
    bulletDotDark: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]",
    bulletDotLight: "bg-indigo-600 shadow-[0_0_6px_rgba(79,70,229,0.5)]",
    orbCore: "radial-gradient(circle at 30% 26%, #FFFFFF 0%, #67E8F9 20%, #6366F1 48%, #1E1B4B 76%, #09090B 100%)",
    orbBloomDark: "radial-gradient(circle, rgba(34,211,238,0.45), rgba(99,102,241,0.34) 55%, transparent 78%)",
    orbBloomLight: "radial-gradient(circle, rgba(79,70,229,0.28), rgba(6,182,212,0.24) 55%, transparent 78%)",
    ring1Color: "rgba(34, 211, 238, 0.6)",
    ring2Color: "rgba(231, 198, 107, 0.55)",
    ring3Color: "rgba(129, 140, 248, 0.6)",
    gridColor: "rgba(99, 102, 241, 0.08)",
  },
  cyber: {
    id: "cyber",
    name: "Cyber HUD",
    dotStyle: "linear-gradient(135deg, #34d399, #14b8a6)",
    dotRing: "ring-emerald-400",
    headingGradient: "from-emerald-300 via-teal-300 to-cyan-200",
    headingGradientLight: "from-emerald-600 via-teal-600 to-cyan-700",
    buttonGradient: "linear-gradient(135deg, #10b981, #0d9488)",
    borderGradient: "linear-gradient(120deg, #34d399, #14b8a6, #22d3ee, #34d399)",
    beamColor1: "#34d399",
    beamColor2: "#2dd4bf",
    auroraTopDark: "radial-gradient(circle, rgba(16,185,129,0.18), rgba(20,184,166,0.14) 55%, transparent 78%)",
    auroraBottomDark: "radial-gradient(circle, rgba(20,184,166,0.15), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(16,185,129,0.15), rgba(20,184,166,0.12) 55%, transparent 78%)",
    auroraBottomLight: "radial-gradient(circle, rgba(20,184,166,0.10), transparent 72%)",
    pillDot: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
    iconTextDark: "text-emerald-300",
    iconTextLight: "text-emerald-700",
    activeRowDark: "border-emerald-400/40 bg-emerald-500/10 text-white",
    activeRowLight: "border-emerald-300 bg-emerald-50 text-slate-900",
    inlineCodeDark: "border-emerald-400/30 bg-emerald-950/75 text-emerald-200",
    inlineCodeLight: "border-emerald-300 bg-emerald-100/90 text-emerald-950",
    userBgDark: "linear-gradient(135deg, rgba(12, 46, 40, 0.48) 0%, rgba(14, 48, 54, 0.44) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(209, 250, 229, 0.62) 0%, rgba(204, 251, 241, 0.58) 100%)",
    aiBgDark: "linear-gradient(165deg, rgba(18, 34, 34, 0.48) 0%, rgba(10, 19, 21, 0.54) 100%)",
    aiBgLight: "linear-gradient(165deg, rgba(255, 255, 255, 0.68) 0%, rgba(236, 253, 245, 0.56) 100%)",
    quoteDark: "border-emerald-400 bg-emerald-500/10 text-zinc-100",
    quoteLight: "border-emerald-600 bg-emerald-50 text-slate-900",
    bulletDotDark: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]",
    bulletDotLight: "bg-emerald-600 shadow-[0_0_6px_rgba(5,150,105,0.5)]",
    orbCore: "radial-gradient(circle at 30% 26%, #FFFFFF 0%, #6EE7B7 20%, #0D9488 48%, #064E3B 76%, #09090B 100%)",
    orbBloomDark: "radial-gradient(circle, rgba(52,211,153,0.44), rgba(20,184,166,0.32) 55%, transparent 78%)",
    orbBloomLight: "radial-gradient(circle, rgba(16,185,129,0.28), rgba(20,184,166,0.22) 55%, transparent 78%)",
    ring1Color: "rgba(52, 211, 153, 0.65)",
    ring2Color: "rgba(231, 198, 107, 0.55)",
    ring3Color: "rgba(45, 212, 191, 0.6)",
    gridColor: "rgba(20, 184, 166, 0.08)",
  },
  solaris: {
    id: "solaris",
    name: "Solaris Gold",
    dotStyle: "linear-gradient(135deg, #fbbf24, #f97316)",
    dotRing: "ring-amber-400",
    headingGradient: "from-amber-200 via-amber-400 to-orange-300",
    headingGradientLight: "from-amber-600 via-orange-600 to-amber-700",
    buttonGradient: "linear-gradient(135deg, #f59e0b, #ea580c)",
    borderGradient: "linear-gradient(120deg, #fcd34d, #f59e0b, #fb923c, #fcd34d)",
    beamColor1: "#fcd34d",
    beamColor2: "#fb923c",
    auroraTopDark: "radial-gradient(circle, rgba(245,158,11,0.18), rgba(249,115,22,0.12) 55%, transparent 78%)",
    auroraBottomDark: "radial-gradient(circle, rgba(234,88,12,0.14), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(245,158,11,0.16), rgba(249,115,22,0.10) 55%, transparent 78%)",
    auroraBottomLight: "radial-gradient(circle, rgba(245,158,11,0.09), transparent 72%)",
    pillDot: "bg-amber-400 shadow-[0_0_8px_#fbbf24]",
    iconTextDark: "text-amber-300",
    iconTextLight: "text-amber-700",
    activeRowDark: "border-amber-400/40 bg-amber-500/10 text-white",
    activeRowLight: "border-amber-300 bg-amber-50 text-slate-900",
    inlineCodeDark: "border-amber-400/30 bg-amber-950/75 text-amber-200",
    inlineCodeLight: "border-amber-300 bg-amber-100/90 text-amber-950",
    userBgDark: "linear-gradient(135deg, rgba(52, 34, 14, 0.48) 0%, rgba(56, 26, 16, 0.44) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(254, 243, 199, 0.62) 0%, rgba(255, 237, 213, 0.58) 100%)",
    aiBgDark: "linear-gradient(165deg, rgba(34, 27, 20, 0.48) 0%, rgba(16, 14, 12, 0.54) 100%)",
    aiBgLight: "linear-gradient(165deg, rgba(255, 255, 255, 0.68) 0%, rgba(255, 251, 235, 0.56) 100%)",
    quoteDark: "border-amber-400 bg-amber-500/10 text-zinc-100",
    quoteLight: "border-amber-600 bg-amber-50 text-slate-900",
    bulletDotDark: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]",
    bulletDotLight: "bg-amber-600 shadow-[0_0_6px_rgba(217,119,6,0.5)]",
    orbCore: "radial-gradient(circle at 30% 26%, #FFFFFF 0%, #FDE68A 20%, #F59E0B 48%, #7C2D12 76%, #09090B 100%)",
    orbBloomDark: "radial-gradient(circle, rgba(251,191,36,0.42), rgba(249,115,22,0.28) 55%, transparent 78%)",
    orbBloomLight: "radial-gradient(circle, rgba(245,158,11,0.28), rgba(249,115,22,0.20) 55%, transparent 78%)",
    ring1Color: "rgba(251, 191, 36, 0.65)",
    ring2Color: "rgba(34, 211, 238, 0.5)",
    ring3Color: "rgba(251, 146, 60, 0.6)",
    gridColor: "rgba(245, 158, 11, 0.075)",
  },
  holo: {
    id: "holo",
    name: "Holo Frost",
    dotStyle: "linear-gradient(135deg, #e879f9, #38bdf8)",
    dotRing: "ring-fuchsia-400",
    headingGradient: "from-fuchsia-300 via-sky-300 to-indigo-300",
    headingGradientLight: "from-fuchsia-600 via-sky-600 to-indigo-600",
    buttonGradient: "linear-gradient(135deg, #d946ef, #0ea5e9)",
    borderGradient: "linear-gradient(120deg, #e879f9, #38bdf8, #818cf8, #e879f9)",
    beamColor1: "#e879f9",
    beamColor2: "#38bdf8",
    auroraTopDark: "radial-gradient(circle, rgba(217,70,239,0.17), rgba(56,189,248,0.15) 55%, transparent 78%)",
    auroraBottomDark: "radial-gradient(circle, rgba(56,189,248,0.15), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(217,70,239,0.13), rgba(56,189,248,0.13) 55%, transparent 78%)",
    auroraBottomLight: "radial-gradient(circle, rgba(56,189,248,0.10), transparent 72%)",
    pillDot: "bg-fuchsia-400 shadow-[0_0_8px_#e879f9]",
    iconTextDark: "text-fuchsia-300",
    iconTextLight: "text-fuchsia-700",
    activeRowDark: "border-fuchsia-400/40 bg-fuchsia-500/10 text-white",
    activeRowLight: "border-fuchsia-300 bg-fuchsia-50 text-slate-900",
    inlineCodeDark: "border-fuchsia-400/30 bg-fuchsia-950/75 text-fuchsia-200",
    inlineCodeLight: "border-fuchsia-300 bg-fuchsia-100/90 text-fuchsia-950",
    userBgDark: "linear-gradient(135deg, rgba(50, 20, 62, 0.48) 0%, rgba(18, 36, 62, 0.44) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(250, 232, 255, 0.62) 0%, rgba(224, 242, 254, 0.58) 100%)",
    aiBgDark: "linear-gradient(165deg, rgba(32, 22, 42, 0.48) 0%, rgba(14, 12, 24, 0.54) 100%)",
    aiBgLight: "linear-gradient(165deg, rgba(255, 255, 255, 0.68) 0%, rgba(253, 244, 255, 0.56) 100%)",
    quoteDark: "border-fuchsia-400 bg-fuchsia-500/10 text-zinc-100",
    quoteLight: "border-fuchsia-600 bg-fuchsia-50 text-slate-900",
    bulletDotDark: "bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.85)]",
    bulletDotLight: "bg-fuchsia-600 shadow-[0_0_6px_rgba(192,38,211,0.5)]",
    orbCore: "radial-gradient(circle at 30% 26%, #FFFFFF 0%, #F0ABFC 20%, #38BDF8 48%, #4A044E 76%, #09090B 100%)",
    orbBloomDark: "radial-gradient(circle, rgba(232,121,249,0.42), rgba(56,189,248,0.34) 55%, transparent 78%)",
    orbBloomLight: "radial-gradient(circle, rgba(217,70,239,0.24), rgba(14,165,233,0.24) 55%, transparent 78%)",
    ring1Color: "rgba(232, 121, 249, 0.65)",
    ring2Color: "rgba(56, 189, 248, 0.65)",
    ring3Color: "rgba(231, 198, 107, 0.52)",
    gridColor: "rgba(217, 70, 239, 0.075)",
  },
};

const SUGGESTIONS = [
  {
    id: "design-system",
    title: "Design System",
    subtitle: "Dual-theme tokens & luxury typography",
    icon: PaletteIcon,
    prompt:
      "Design a scalable token architecture for a luxury dual-theme (Obsidian Dark & Alabaster Light) design system with CSS variables and examples.",
  },
  {
    id: "3d-shaders",
    title: "3D Shaders",
    subtitle: "Liquid-chrome Fresnel & gyroscopic motion",
    icon: LayersIcon,
    prompt:
      "Explain how to craft a liquid-chrome Fresnel shader effect in GLSL and high-FPS CSS/SVG animations.",
  },
  {
    id: "micro-interactions",
    title: "Micro-Interactions",
    subtitle: "Elastic spring-bounce physics in React",
    icon: ZapIcon,
    prompt:
      "Show best practices for bouncy spring physics using cubic-bezier(0.34, 1.56, 0.64, 1) and animated Lucide icons in React.",
  },
  {
    id: "glassmorphism",
    title: "Glassmorphism",
    subtitle: "Frosted layers with >7:1 readability",
    icon: CodeXmlIcon,
    prompt:
      "How do I build frosted glassmorphism cards that maintain >7:1 text contrast in both dark and light mode?",
  },
];

const MOCK_RESPONSES = {
  "design-system": `### Novi Design System Tokens

A high-contrast dual-theme system separates **semantic tokens** from raw accents so switching between Obsidian and Alabaster feels instantaneous.

> **Contrast Rule:** Anchor body text above 7:1 while letting accents illuminate borders, bullets, and active focus rings.

- **Obsidian Canvas:** \`#09090B\` with \`bg-zinc-900/80\` frosted layers
- **Alabaster Canvas:** \`#F4F5F8\` with \`bg-white/95\` crisp surfaces
- **Live Accents:** Cyan/Indigo, Cyber Emerald, Solaris Gold, and Holo Frost

\`\`\`css
:root {
  --spring-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --canvas-dark: #09090B;
  --canvas-light: #F4F5F8;
}
\`\`\``,
  "3d-shaders": `### Liquid-Chrome Fresnel & 3D Orbitals

Liquid-chrome realism combines **grazing-angle Fresnel highlights** with organic \`border-radius\` morphing and multi-axis gyroscopic rings.

- **Specular Highlight:** Offset bright core reflection at \`30% 26%\`
- **3D Perspective:** Wrap orbital rings in \`perspective: 1000px\` with \`preserve-3d\`
- **Telemetry Layer:** Add a dashed outer ring and twinkling stardust SVG overlay

\`\`\`glsl
float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
vec3 iridescence = mix(vec3(0.13, 0.83, 0.93), vec3(0.91, 0.78, 0.42), fresnel);
gl_FragColor = vec4(baseChrome + iridescence * fresnel, 1.0);
\`\`\``,
  "micro-interactions": `### Universal Bouncy Spring Physics

Using \`cubic-bezier(0.34, 1.56, 0.64, 1)\` gives UI controls a tactile overshoot that feels alive without slowing down workflows.

> **Tip:** Pair \`.spring-bounce\` transitions with \`useIconHover()\` so hovering the card or button animates the icon inside smoothly.

- **Pop-In Entrance:** Scale from \`0.88\` → \`1.03\` → \`1.0\` via \`@keyframes popSpring\`
- **Tactile Press:** Apply \`hover:scale-105 active:scale-95\` on primary actions
- **Hover Reveal:** Slide contextual arrows into view on list item hover

\`\`\`css
.spring-bounce {
  transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
}
\`\`\``,
  glassmorphism: `### High-Contrast Frosted Glassmorphism

Frosted layers stay razor-sharp when paired with **specular top borders** and high-opacity backing tints.

- **Dark Cards:** \`bg-zinc-900/80\` + \`border-white/10\` + \`text-zinc-100\`
- **Light Cards:** \`bg-white/95\` + \`border-slate-200\` + \`text-slate-900\`
- **Code Terminal:** Dedicated \`#0c0e14\` surface with bright syntax text

\`\`\`tsx
<div className="spring-bounce rounded-3xl border border-white/10 bg-zinc-900/80 p-5 backdrop-blur-2xl">
  High-contrast glass panel
</div>
\`\`\``,
};

function buildMockReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("design system") || lower.includes("token")) return MOCK_RESPONSES["design-system"];
  if (lower.includes("shader") || lower.includes("fresnel") || lower.includes("chrome")) return MOCK_RESPONSES["3d-shaders"];
  if (lower.includes("micro-interaction") || lower.includes("spring")) return MOCK_RESPONSES["micro-interactions"];
  if (lower.includes("glassmorphism") || lower.includes("contrast")) return MOCK_RESPONSES["glassmorphism"];

  return `### Novi AI Studio Synthesis

Here is a structured breakdown for **${prompt.slice(0, 90)}${prompt.length > 90 ? "…" : ""}**:

> **Studio Ready:** Live Gemini API connects automatically when \`VITE_API_KEY\` is configured in \`.env\`, with instant rich markdown & terminal code rendering.

- **Spring Physics:** Elastic \`cubic-bezier(0.34, 1.56, 0.64, 1)\` across every surface
- **Reactive Core:** The 3D \`EnergyOrb\` responds to your cursor and activity state

\`\`\`js
const noviResponse = {
  studio: "Novi. AI Studio",
  status: "illuminated",
  themeSupport: ["Obsidian", "Cyber HUD", "Solaris Gold", "Holo Frost"],
};
\`\`\``;
}

async function fetchGemini(conversation, externalSignal) {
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
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents }),
          signal: controller.signal,
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts
          ?.filter((p) => !p.thought && typeof p.text === "string")
          .map((p) => p.text)
          .join("")
          .trim();
        if (text) return text;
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

// ---------------------------------------------------------------------------
// Hover-Animated Icon Primitives (@animateicons/react/lucide)
// ---------------------------------------------------------------------------
function AnimatedButton({
  icon,
  iconSize = 18,
  iconClassName = "",
  className = "",
  children,
  ...rest
}) {
  const { ref, triggerProps } = useIconHover();
  return (
    <button type="button" className={className} {...triggerProps} {...rest}>
      {createElement(icon, {
        ref,
        size: iconSize,
        className: `shrink-0 ${iconClassName}`,
      })}
      {children}
    </button>
  );
}

function AnimatedAnchor({
  icon,
  iconSize = 16,
  iconClassName = "",
  className = "",
  children,
  ...rest
}) {
  const { ref, triggerProps } = useIconHover();
  return (
    <a className={className} {...triggerProps} {...rest}>
      {createElement(icon, {
        ref,
        size: iconSize,
        className: `shrink-0 ${iconClassName}`,
      })}
      {children}
    </a>
  );
}

// ---------------------------------------------------------------------------
// Custom Inline Brand Logo (NoviLogo)
// ---------------------------------------------------------------------------
function NoviLogo({ size = 34 }) {
  return (
    <div
      className="spring-bounce relative flex shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-zinc-900/90 shadow-[0_8px_22px_-6px_rgba(99,102,241,0.55)] transition-transform duration-300 hover:scale-105"
      style={{ width: size, height: size }}
    >
      <svg
        width={size * 0.65}
        height={size * 0.65}
        viewBox="0 0 36 36"
        fill="none"
        aria-label="Novi Logo"
      >
        <defs>
          <linearGradient id="noviNGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <path
          d="M9 28V8L27 28V8"
          stroke="url(#noviNGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="8" r="2.6" fill="#22D3EE" />
        <circle cx="27" cy="28" r="2.6" fill="#E879F9" />
        <circle cx="27" cy="8" r="2" fill="#818CF8" opacity="0.85" />
        <circle cx="9" cy="28" r="2" fill="#38BDF8" opacity="0.85" />
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3D Obsidian Glass Pod Bot with Recessed Dot-Matrix LED Face
// ---------------------------------------------------------------------------
function EnergyOrb({
  size = "lg",
  isActive = false,
  isTyping = false,
  typingTick = 0,
  theme,
  isDark,
}) {
  const stageRef = useRef(null);
  const faceRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isSmall = size === "sm";

  useEffect(() => {
    if (isSmall) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const handlePointerMove = (e) => {
      const el = stageRef.current;
      if (!el) return;
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      const rotY = nx * 28;
      const rotX = -ny * 24;
      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      if (faceRef.current && !isTyping) {
        const fx = nx * 10;
        const fy = ny * 7;
        faceRef.current.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 18px)`;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [isSmall, isTyping]);

  // Attentive reaction when user is typing in the input box
  useEffect(() => {
    if (isSmall || !faceRef.current) return;
    if (isTyping) {
      const jitterX = typingTick % 2 === 0 ? -2 : 2;
      faceRef.current.style.transform = `translate3d(${jitterX}px, 5px, 20px)`;
    }
  }, [isSmall, isTyping, typingTick]);

  const showWink = isHovered || (isTyping && typingTick > 0 && typingTick % 6 === 0);

  if (isSmall) {
    return (
      <div
        className={`spring-bounce relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full select-none transition-transform duration-300 hover:scale-115 ${
          isActive ? "robot-active" : ""
        }`}
        style={{
          background:
            "radial-gradient(circle at 32% 24%, rgba(72, 96, 148, 0.36) 0%, #090d18 48%, #020307 84%, #151e36 100%)",
          boxShadow: isDark
            ? `inset 0 1px 2px rgba(255,255,255,0.22), inset 0 -4px 8px rgba(0,0,0,0.85), 0 0 14px -2px ${theme.beamColor1}55`
            : `inset 0 1px 2px rgba(255,255,255,0.35), 0 6px 14px -4px rgba(15,23,42,0.35)`,
          border: "1px solid rgba(255,255,255,0.14)",
        }}
        aria-hidden="true"
      >
        <div
          className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full"
          style={{
            background: `radial-gradient(circle at 62% 42%, ${theme.beamColor1}e0 0%, ${theme.beamColor2}aa 54%, rgba(6,10,20,0.92) 88%)`,
            boxShadow: `0 0 10px ${theme.beamColor1}88`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              backgroundImage:
                "radial-gradient(rgba(3, 6, 14, 0.7) 0.7px, transparent 0.7px)",
              backgroundSize: "2px 2px",
            }}
          />
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="robot-eye h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_5px_#fff]" />
            <span className="robot-eye h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_5px_#fff]" />
          </div>
        </div>
      </div>
    );
  }

  const typingTiltZ = isTyping ? (typingTick % 2 === 0 ? -3.5 : 3.5) : 0;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex h-36 w-36 cursor-pointer shrink-0 items-center justify-center select-none sm:h-40 sm:w-40 ${
        isActive ? "robot-active" : ""
      } ${isHovered ? "robot-hovered" : ""} ${isTyping ? "robot-typing" : ""}`}
      aria-hidden="true"
    >
      {/* Seamless Ambient Aura (fades cleanly before edge) */}
      <div
        className={`spring-bounce pointer-events-none absolute -inset-10 rounded-full transition-[transform,opacity] duration-500 ${
          isHovered || isActive || isTyping
            ? "scale-115 opacity-100"
            : "scale-100 opacity-75"
        }`}
        style={{
          background: `radial-gradient(circle, ${theme.beamColor1}2e 0%, ${theme.beamColor2}1c 36%, transparent 66%)`,
          willChange: "transform, opacity",
        }}
      />

      {/* 3D Mouse-Rotating Stage */}
      <div
        ref={stageRef}
        className="robot-3d-stage spring-bounce relative flex h-full w-full items-center justify-center transition-transform duration-200"
      >
        <div
          className={`robot-float-wrap spring-bounce relative flex h-32 w-32 items-center justify-center rounded-full transition-transform duration-400 active:scale-90 sm:h-36 sm:w-36 ${
            isHovered ? "-translate-y-3 scale-116" : "translate-y-0 scale-100"
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: isTyping
              ? `translateY(3px) rotateX(-12deg) rotateZ(${typingTiltZ}deg) scale(1.08)`
              : undefined,
            background: isDark
              ? `radial-gradient(circle at 34% 22%, rgba(84, 114, 174, 0.34) 0%, #0b101d 44%, #030408 82%, ${theme.beamColor2}28 100%)`
              : `radial-gradient(circle at 34% 22%, rgba(110, 138, 198, 0.42) 0%, #0e1424 46%, #05070e 84%, ${theme.beamColor2}38 100%)`,
            border: isHovered || isTyping
              ? `1.5px solid ${theme.beamColor1}88`
              : "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow: isDark
              ? `0 24px 48px -12px rgba(0,0,0,0.92), inset 0 2px 6px rgba(165, 200, 255, 0.24), inset -6px -10px 22px rgba(0,0,0,0.88), 0 0 30px -6px ${theme.beamColor1}55`
              : `0 22px 44px -14px rgba(15,23,42,0.45), inset 0 2px 6px rgba(200, 225, 255, 0.32), inset -6px -10px 22px rgba(0,0,0,0.85), 0 0 26px -6px ${theme.beamColor1}44`,
          }}
        >
          {/* Curved Top-Left Glass Rim Specular Highlight */}
          <div
            className="pointer-events-none absolute top-2 left-4 h-10 w-20 rounded-full opacity-35"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.65) 0%, transparent 70%)",
              transform: "rotate(-24deg)",
            }}
          />

          {/* Circular Recessed Glowing Dot-Matrix Lens (zero square edges) */}
          <div
            ref={faceRef}
            className="spring-bounce relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full transition-transform duration-200 sm:h-26 sm:w-26"
            style={{
              transform: "translate3d(0px, 0px, 18px)",
              background: `radial-gradient(circle at 60% 42%, ${theme.beamColor1}ea 0%, ${theme.beamColor2}b8 42%, rgba(14, 22, 44, 0.7) 66%, transparent 82%)`,
              boxShadow: `0 0 28px -4px ${theme.beamColor1}88`,
            }}
          >
            {/* Micro Dot-Matrix LED Pixel Mask */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(3, 6, 14, 0.74) 0.95px, transparent 0.95px)",
                backgroundSize: "2.8px 2.8px",
                maskImage: "radial-gradient(circle, black 46%, transparent 76%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black 46%, transparent 76%)",
              }}
            />

            {/* Pure Glowing White Circular Eyes + Playful Wink on Hover */}
            <svg
              viewBox="0 0 56 30"
              className="relative z-10 h-8 w-14 overflow-visible"
              style={{
                filter: `drop-shadow(0 0 6px #ffffff) drop-shadow(0 0 12px ${theme.beamColor1})`,
              }}
            >
              {/* Left Circular Eye */}
              <g className="robot-eye" style={{ transformOrigin: "17px 15px" }}>
                <circle
                  cx="17"
                  cy="15"
                  r={isHovered ? "5.2" : isTyping ? "5.4" : "4.8"}
                  fill="#FFFFFF"
                />
              </g>

              {/* Right Circular Eye (or playful < wink on hover) */}
              <g className="robot-eye" style={{ transformOrigin: "39px 15px" }}>
                {showWink ? (
                  <path
                    d="M42.5 9.5 L35 15 L42.5 20.5"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <circle
                    cx="39"
                    cy="15"
                    r={isTyping ? "5.4" : "4.8"}
                    fill="#FFFFFF"
                  />
                )}
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dedicated Terminal-Style CodeBlock Component
// ---------------------------------------------------------------------------
function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e14] text-zinc-100 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
          {language || "code"}
        </span>
        <AnimatedButton
          icon={copied ? CheckIcon : CopyIcon}
          iconSize={13}
          onClick={handleCopy}
          className="spring-bounce inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-100 transition hover:scale-105 hover:border-cyan-400/50 hover:bg-cyan-400/15 active:scale-95"
          aria-label="Copy code snippet"
        >
          <span>{copied ? "Copied" : "Copy"}</span>
        </AnimatedButton>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ---------------------------------------------------------------------------
// High-Contrast Markdown Renderer (FormattedText)
// ---------------------------------------------------------------------------
function renderInline(text, theme, isDark) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className={`mx-0.5 rounded-md border px-1.5 py-0.5 font-mono text-[0.84em] font-medium ${
            isDark ? theme.inlineCodeDark : theme.inlineCodeLight
          }`}
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong
          key={idx}
          className={`font-semibold ${isDark ? "text-white" : "text-slate-950"}`}
        >
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em
          key={idx}
          className={`italic ${isDark ? "text-zinc-200" : "text-slate-800"}`}
        >
          {token.slice(1, -1)}
        </em>
      );
    }
    return token;
  });
}

function FormattedText({ text, theme, isDark, isStreaming = false }) {
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g;
  const segments = [];
  let cursor = 0;
  let match;

  while ((match = fenceRegex.exec(text)) !== null) {
    if (match.index > cursor) {
      segments.push({ type: "text", value: text.slice(cursor, match.index) });
    }
    segments.push({
      type: "code",
      language: match[1],
      value: match[2].replace(/\n$/, ""),
    });
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) {
    segments.push({ type: "text", value: text.slice(cursor) });
  }

  const renderMarkdownBlock = (raw, segKey) => {
    const lines = raw.split("\n");
    const nodes = [];
    let bullets = [];
    let numbered = [];

    const flushBullets = (idx) => {
      if (bullets.length === 0) return;
      nodes.push(
        <ul key={`${segKey}-ul-${idx}`} className="my-2.5 space-y-2 pl-1">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isDark ? theme.bulletDotDark : theme.bulletDotLight
                }`}
              />
              <span className="min-w-0 flex-1">{renderInline(b, theme, isDark)}</span>
            </li>
          ))}
        </ul>
      );
      bullets = [];
    };

    const flushNumbered = (idx) => {
      if (numbered.length === 0) return;
      nodes.push(
        <ol key={`${segKey}-ol-${idx}`} className="my-2.5 space-y-2 pl-0.5">
          {numbered.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
              <span
                className={`mt-0.5 inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md border px-1 font-mono text-[11px] font-bold ${
                  isDark ? theme.inlineCodeDark : theme.inlineCodeLight
                }`}
              >
                {item.num}
              </span>
              <span className="min-w-0 flex-1">
                {renderInline(item.content, theme, isDark)}
              </span>
            </li>
          ))}
        </ol>
      );
      numbered = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      const bulletMatch = trimmed.match(/^(?:•|-|\*)\s+(.*)$/);
      const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      const quoteMatch = trimmed.match(/^>\s+(.*)$/);
      const hrMatch = trimmed.match(/^(?:---|\*\*\*|___)\s*$/);

      if (bulletMatch) {
        flushNumbered(idx);
        bullets.push(bulletMatch[1]);
        return;
      }

      if (numberedMatch) {
        flushBullets(idx);
        numbered.push({ num: numberedMatch[1], content: numberedMatch[2] });
        return;
      }

      flushBullets(idx);
      flushNumbered(idx);
      if (!trimmed) return;

      if (hrMatch) {
        nodes.push(
          <hr
            key={`${segKey}-hr-${idx}`}
            className={`my-3.5 border-0 border-t ${
              isDark ? "border-white/10" : "border-slate-200"
            }`}
          />
        );
        return;
      }

      if (headingMatch) {
        const level = headingMatch[1].length;
        const sizeClass =
          level <= 2
            ? "mt-4 mb-2 text-lg font-bold"
            : level === 3
              ? "mt-3.5 mb-1.5 text-base font-bold"
              : "mt-3 mb-1 text-[15px] font-semibold";
        nodes.push(
          <h3
            key={`${segKey}-h-${idx}`}
            className={`${sizeClass} tracking-tight ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {renderInline(headingMatch[2], theme, isDark)}
          </h3>
        );
        return;
      }

      if (quoteMatch) {
        nodes.push(
          <blockquote
            key={`${segKey}-bq-${idx}`}
            className={`my-2.5 rounded-r-xl border-l-2 px-3.5 py-2 text-sm leading-relaxed ${
              isDark ? theme.quoteDark : theme.quoteLight
            }`}
          >
            {renderInline(quoteMatch[1], theme, isDark)}
          </blockquote>
        );
        return;
      }

      nodes.push(
        <p key={`${segKey}-p-${idx}`} className="my-1.5 leading-relaxed">
          {renderInline(trimmed, theme, isDark)}
        </p>
      );
    });

    flushBullets(lines.length);
    flushNumbered(lines.length);
    return nodes;
  };

  return (
    <div
      className={`text-[15px] leading-relaxed ${
        isDark ? "text-zinc-100" : "text-slate-900"
      }`}
    >
      {segments.map((seg, i) =>
        seg.type === "code" ? (
          <CodeBlock key={i} language={seg.language} code={seg.value} />
        ) : (
          <div key={i}>{renderMarkdownBlock(seg.value, i)}</div>
        )
      )}
      {isStreaming && (
        <span
          className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-sm align-middle"
          style={{ background: theme.buttonGradient }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Storage & Formatting Utilities
// ---------------------------------------------------------------------------
function loadSavedChats() {
  try {
    const raw = localStorage.getItem(STORAGE_CHATS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_CHATS) : [];
  } catch {
    return [];
  }
}

function loadSavedDark() {
  try {
    const raw = localStorage.getItem(STORAGE_DARK_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

function loadSavedAccent() {
  try {
    const raw = localStorage.getItem(STORAGE_ACCENT_KEY);
    return raw && UI_THEMES[raw] ? raw : "obsidian";
  } catch {
    return "obsidian";
  }
}

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

// ---------------------------------------------------------------------------
// Main Self-Contained Application: Novi. AI Studio
// ---------------------------------------------------------------------------
export default function App() {
  const [isDark, setIsDark] = useState(() => loadSavedDark());
  const [accentKey, setAccentKey] = useState(() => loadSavedAccent());
  const [chats, setChats] = useState(() => loadSavedChats());
  const [activeChatId, setActiveChatId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024
  );
  const [profileOpen, setProfileOpen] = useState(false);
  const [welcomePhase, setWelcomePhase] = useState("showing"); // "showing" | "exiting" | "done"

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [isListening, setIsListening] = useState(false);

  const inputRef = useRef(null);
  const mirrorRef = useRef(null);
  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);
  const profileBoxRef = useRef(null);
  const typingTimerRef = useRef(null);
  const streamTimerRef = useRef(null);
  const abortRef = useRef(null);
  const recognitionRef = useRef(null);

  const activeTheme = UI_THEMES[accentKey] || UI_THEMES.obsidian;
  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) || null,
    [chats, activeChatId]
  );
  const messages = activeChat ? activeChat.messages : [];
  const isBusy = isThinking || Boolean(streamingMsgId);
  const isOrbActive = isTyping || isBusy;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DARK_KEY, String(isDark));
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACCENT_KEY, accentKey);
    } catch {
      // Ignore storage failures
    }
  }, [accentKey]);

  useEffect(() => {
    if (streamingMsgId) return;
    try {
      localStorage.setItem(STORAGE_CHATS_KEY, JSON.stringify(chats.slice(0, MAX_CHATS)));
    } catch {
      // Ignore storage failures
    }
  }, [chats, streamingMsgId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, streamingMsgId]);

  // First-load Welcome Screen timer
  useEffect(() => {
    if (welcomePhase === "showing") {
      const t = setTimeout(() => setWelcomePhase("exiting"), 1500);
      return () => clearTimeout(t);
    }
    if (welcomePhase === "exiting") {
      const t = setTimeout(() => setWelcomePhase("done"), 380);
      return () => clearTimeout(t);
    }
  }, [welcomePhase]);

  const dismissWelcome = () => {
    if (welcomePhase === "showing") {
      setWelcomePhase("exiting");
    }
  };

  // Close Profile Popover when clicking outside
  useEffect(() => {
    if (!profileOpen) return;
    const onPointerDown = (e) => {
      if (profileBoxRef.current && !profileBoxRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [profileOpen]);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsThinking(false);
    setStreamingMsgId(null);
  }, []);

  const handleNewSession = useCallback(() => {
    stopGeneration();
    setActiveChatId(null);
    setInput("");
    setAttachedFile(null);
    setProfileOpen(false);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
    setTimeout(() => inputRef.current?.focus(), 60);
  }, [stopGeneration]);

  // Global ⌘K / Ctrl+K shortcut for New Session
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleNewSession();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNewSession]);

  const streamReply = useCallback((targetChatId, fullText) => {
    const aiMsgId = `msg_${Date.now()}_ai`;
    const ts = Date.now();

    setChats((prev) =>
      prev.map((c) =>
        c.id === targetChatId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: aiMsgId,
                  role: "assistant",
                  text: "",
                  timestamp: ts,
                  feedback: null,
                  complete: false,
                },
              ],
            }
          : c
      )
    );

    setIsThinking(false);
    setStreamingMsgId(aiMsgId);

    let cursor = 0;
    const step = Math.max(4, Math.ceil(fullText.length / 45));

    streamTimerRef.current = setInterval(() => {
      cursor = Math.min(fullText.length, cursor + step);
      const slice = fullText.slice(0, cursor);
      const done = cursor >= fullText.length;

      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === aiMsgId ? { ...m, text: slice, complete: done } : m
                ),
              }
            : c
        )
      );

      if (done) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setStreamingMsgId(null);
      }
    }, 40);
  }, []);

  const runPrompt = async (promptText, overrideHistory = null, existingId = null) => {
    const trimmed = promptText.trim();
    if (!trimmed || isBusy) return;

    const fullPrompt = attachedFile
      ? `${trimmed}\n\n[Attached: ${attachedFile.name}]\n\`\`\`\n${attachedFile.preview}\n\`\`\``
      : trimmed;

    const targetChatId = existingId || activeChatId || `chat_${Date.now()}`;
    const userMsg = {
      id: `msg_${Date.now()}_u`,
      role: "user",
      text: fullPrompt,
      timestamp: Date.now(),
    };

    const conversation = overrideHistory
      ? [...overrideHistory]
      : [...messages, userMsg];

    if (!overrideHistory) {
      setActiveChatId(targetChatId);
      setChats((prev) => {
        const exists = prev.find((c) => c.id === targetChatId);
        const rawTitle = trimmed.replace(/\s+/g, " ");
        const title =
          rawTitle.length > 32 ? `${rawTitle.slice(0, 32)}…` : rawTitle;
        const updated = exists
          ? { ...exists, messages: [...exists.messages, userMsg] }
          : { id: targetChatId, title, messages: [userMsg] };
        const others = prev.filter((c) => c.id !== targetChatId);
        return [updated, ...others].slice(0, MAX_CHATS);
      });
    }

    setInput("");
    setAttachedFile(null);
    if (inputRef.current) inputRef.current.style.height = "auto";
    setIsThinking(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const [liveReply] = await Promise.all([
        fetchGemini(conversation, controller.signal),
        new Promise((r) => setTimeout(r, 520)),
      ]);
      if (controller.signal.aborted) return;
      streamReply(targetChatId, liveReply || buildMockReply(trimmed));
    } catch (err) {
      if (err?.name === "UserAbortError") return;
      const fallback = `${buildMockReply(trimmed)}\n\n> **Fallback Active:** ${
        err?.message || "Switched to local synthesis."
      }`;
      streamReply(targetChatId, fallback);
    } finally {
      abortRef.current = null;
    }
  };

  const handleRetryLast = () => {
    if (isBusy || !activeChatId || messages.length < 2) return;
    const trimmedMsgs = messages.slice(0, -1);
    const lastUser = trimmedMsgs[trimmedMsgs.length - 1];
    if (!lastUser || lastUser.role !== "user") return;

    setChats((prev) =>
      prev.map((c) => (c.id === activeChatId ? { ...c, messages: trimmedMsgs } : c))
    );
    runPrompt(lastUser.text, trimmedMsgs, activeChatId);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 130)}px`;

    setIsTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => setIsTyping(false), 900);
  };

  const handleCopyMessage = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleFeedback = (msgId, type) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === msgId
                  ? { ...m, feedback: m.feedback === type ? null : type }
                  : m
              ),
            }
          : c
      )
    );
  };

  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation();
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) setActiveChatId(null);
  };

  const handleFileAttach = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result : "";
      setAttachedFile({
        name: file.name,
        preview: content.slice(0, 1800) || `Binary file (${file.size} bytes)`,
      });
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRec =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setInput((prev) =>
        prev
          ? `${prev} [Voice prompt]`
          : "Explain 3D liquid-chrome shaders with GLSL"
      );
      inputRef.current?.focus();
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  return (
    <div
      className={`relative flex h-screen w-screen overflow-hidden font-sans transition-colors duration-500 ${
        isDark ? "bg-[#09090B] text-zinc-100" : "bg-[#F4F5F8] text-slate-900"
      }`}
    >
      {/* Self-Contained Bouncy Spring Physics & 3D EnergyOrb Keyframes */}
      <style>{`
        .spring-bounce {
          transition-timing-function: cubic-bezier(0.22, 1.85, 0.45, 1);
        }

        @keyframes popSpring {
          0% {
            opacity: 0;
            transform: scale(0.76) translateY(18px);
          }
          55% {
            opacity: 1;
            transform: scale(1.06) translateY(-4px);
          }
          78% {
            transform: scale(0.985) translateY(1.5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .animate-pop-spring {
          animation: popSpring 0.56s cubic-bezier(0.22, 1.75, 0.45, 1) both;
        }

        @keyframes robotFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes robotShadowPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(0.84); opacity: 0.4; }
        }
        @keyframes robotEyeBlink {
          0%, 44%, 48%, 100% { transform: scaleY(1); }
          46% { transform: scaleY(0.12); }
        }
        @keyframes robotWaveBar {
          0%, 100% { height: 4px; }
          50% { height: 10px; }
        }
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-5px); opacity: 1; }
        }

        .robot-3d-stage {
          perspective: 1000px;
          transform-style: preserve-3d;
        }
        .robot-float-wrap {
          animation: robotFloat 3.6s ease-in-out infinite;
          will-change: transform;
        }
        .robot-hovered .robot-float-wrap {
          animation-play-state: paused;
        }
        .robot-shadow {
          animation: robotShadowPulse 3.6s ease-in-out infinite;
        }
        .robot-eye {
          animation: robotEyeBlink 4.2s ease-in-out infinite;
          transform-origin: center;
        }
        .robot-active .robot-eye {
          animation-duration: 1.3s;
        }
        .robot-wave-bar {
          animation: robotWaveBar 0.55s ease-in-out infinite;
        }

        .novi-dot {
          animation: dotBounce 1.1s ease-in-out infinite;
        }
        .novi-dot:nth-child(2) { animation-delay: 0.16s; }
        .novi-dot:nth-child(3) { animation-delay: 0.32s; }

        @keyframes welcomeBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .welcome-progress-bar {
          transform-origin: left center;
          animation: welcomeBar 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes charGlowBounce {
          0% {
            opacity: 0;
            transform: translateY(3px) scale(0.9);
            text-shadow: 0 0 8px var(--char-glow, #22d3ee);
          }
          60% {
            opacity: 1;
            transform: translateY(-1px) scale(1.04);
            text-shadow: 0 0 5px var(--char-glow, #22d3ee);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            text-shadow: none;
          }
        }
        .char-glow-bounce {
          animation: charGlowBounce 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        .input-sync-font {
          font-kerning: none;
          font-variant-ligatures: none;
        }

        .input-pill-box:focus-within {
          border-color: var(--focus-glow, #22d3ee) !important;
          box-shadow: 0 0 24px -3px var(--focus-glow, #22d3ee), 0 0 0 1px var(--focus-glow, #22d3ee) !important;
        }

        /* Ensure all clickable controls use pointer cursor */
        button:not(:disabled),
        a[href],
        [role="button"] {
          cursor: pointer;
        }
        button:disabled {
          cursor: not-allowed;
        }

        /* Clean custom thin scrollbars */
        ::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(148, 163, 184, 0.22);
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(148, 163, 184, 0.42);
        }
      `}</style>

      {/* Ambient Radial Aurora Glows + 42px Spatial Grid Overlay (pure radial-gradient — zero expensive blur filter) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="spring-bounce absolute -top-44 left-1/2 h-[560px] w-[960px] -translate-x-1/2 transition-opacity duration-700"
          style={{
            background: isDark ? activeTheme.auroraTopDark : activeTheme.auroraTopLight,
            opacity: isOrbActive ? 1 : 0.78,
          }}
        />
        <div
          className="spring-bounce absolute -bottom-52 left-1/3 h-[500px] w-[860px] transition-opacity duration-700"
          style={{
            background: isDark ? activeTheme.auroraBottomDark : activeTheme.auroraBottomLight,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, ${activeTheme.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${activeTheme.gridColor} 1px, transparent 1px)`,
            backgroundSize: "42px 42px",
            maskImage: "radial-gradient(circle at 50% 42%, black 25%, transparent 88%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 42%, black 25%, transparent 88%)",
          }}
        />
      </div>

      {/* First-Load Welcome Intro Screen */}
      {welcomePhase !== "done" ? (
        <div
          onClick={dismissWelcome}
          className={`spring-bounce relative z-50 flex h-full w-full cursor-pointer flex-col items-center justify-center px-6 text-center transition-all duration-400 ${
            welcomePhase === "exiting"
              ? "scale-95 opacity-0"
              : "scale-100 opacity-100"
          }`}
        >
          <div className="animate-pop-spring flex flex-col items-center">
            <EnergyOrb
              size="lg"
              isActive
              theme={activeTheme}
              isDark={isDark}
            />

            <div
              className="animate-pop-spring mt-6 flex items-center gap-3"
              style={{ animationDelay: "90ms" }}
            >
              <NoviLogo size={42} />
              <div className="text-left">
                <h1
                  className={`bg-gradient-to-r bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl ${
                    isDark ? activeTheme.headingGradient : activeTheme.headingGradientLight
                  }`}
                >
                  Welcome to Novi.
                </h1>
                <p
                  className={`text-[11px] font-bold tracking-[0.24em] ${
                    isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                  }`}
                >
                  AI STUDIO
                </p>
              </div>
            </div>

            <div
              className={`animate-pop-spring mt-6 h-1 w-48 overflow-hidden rounded-full ${
                isDark ? "bg-white/10" : "bg-slate-200"
              }`}
              style={{ animationDelay: "160ms" }}
            >
              <div
                className="welcome-progress-bar h-full w-full rounded-full"
                style={{ background: activeTheme.buttonGradient }}
              />
            </div>

            <span
              className={`animate-pop-spring mt-3 text-xs font-medium ${
                isDark ? "text-zinc-400" : "text-slate-500"
              }`}
              style={{ animationDelay: "220ms" }}
            >
              Initializing workspace… click anywhere to enter
            </span>
          </div>
        </div>
      ) : (
        <>
          {/* Floating Re-Open Button (top-4 left-4 when sidebar collapsed or on mobile) */}
          <div
            className={`spring-bounce fixed top-4 left-4 z-30 transition-[transform,opacity] duration-300 ${
              sidebarOpen
                ? "pointer-events-none scale-75 opacity-0 lg:pointer-events-none"
                : "animate-pop-spring scale-100 opacity-100"
            }`}
          >
            <AnimatedButton
              icon={MenuIcon}
              iconSize={19}
              onClick={() => setSidebarOpen(true)}
              className={`spring-bounce inline-flex h-10 w-10 items-center justify-center rounded-2xl border backdrop-blur-md lg:backdrop-blur-xl transition-transform duration-300 hover:scale-110 active:scale-95 ${
                isDark
                  ? "border-white/12 bg-zinc-950/60 text-zinc-100 shadow-lg hover:border-white/25"
                  : "border-slate-300/80 bg-white/75 text-slate-900 shadow-md hover:border-slate-400"
              }`}
              aria-label="Open Novi sidebar"
            />
          </div>

          {/* Mobile Backdrop (no full-screen blur filter for smooth 60fps mobile drawer) */}
          <div
            className={`fixed inset-0 z-30 bg-black/55 transition-opacity duration-300 lg:hidden ${
              sidebarOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
            onClick={() => setSidebarOpen(false)}
          />

          {/* Detached Floating Glass Sidebar */}
          <aside
            className={`spring-bounce fixed inset-y-0 left-0 z-40 my-3 ml-3 flex w-72 flex-col rounded-3xl border p-4 backdrop-blur-md lg:backdrop-blur-2xl transition-[transform,opacity] duration-400 lg:relative lg:inset-auto lg:transition-all lg:duration-500 ${
              sidebarOpen
                ? "translate-x-0 scale-100 opacity-100"
                : "pointer-events-none -translate-x-[120%] scale-95 opacity-100 lg:ml-0 lg:w-0 lg:overflow-hidden lg:border-0 lg:p-0 lg:opacity-0"
            } ${
              isDark
                ? "border-white/12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "border-slate-300/80 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)]"
            }`}
            style={{
              background: isDark
                ? "linear-gradient(165deg, rgba(20, 24, 36, 0.44) 0%, rgba(10, 12, 18, 0.52) 100%)"
                : "linear-gradient(165deg, rgba(255, 255, 255, 0.68) 0%, rgba(244, 246, 250, 0.56) 100%)",
            }}
            aria-label="Novi Sidebar"
          >
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-3.5">
          <div className="flex items-center gap-2.5">
            <NoviLogo size={36} />
            <div>
              <div className="text-base font-extrabold tracking-tight leading-none">
                Novi.
              </div>
              <div
                className={`mt-1 text-[10px] font-bold tracking-[0.18em] ${
                  isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                }`}
              >
                AI STUDIO
              </div>
            </div>
          </div>

          <AnimatedButton
            icon={PanelLeftCloseIcon}
            iconSize={16}
            onClick={() => setSidebarOpen(false)}
            className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
              isDark
                ? "border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10"
                : "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
            }`}
            aria-label="Collapse sidebar"
          />
        </div>

        {/* New Session Button (+ rotates on hover + ⌘K badge) */}
        <button
          type="button"
          onClick={handleNewSession}
          className={`spring-bounce group mt-1 flex w-full items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm font-semibold transition duration-300 hover:scale-[1.02] active:scale-[0.97] ${
            isDark
              ? "border-white/12 bg-white/[0.06] text-white hover:border-white/25 hover:bg-white/[0.1]"
              : "border-slate-200 bg-white text-slate-900 shadow-xs hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <span className="spring-bounce inline-flex transition-transform duration-300 group-hover:rotate-90">
            <PlusIcon size={17} />
          </span>
          <span className="flex-1 text-left">New Session</span>
          <span
            className={`inline-flex items-center gap-0.5 rounded-lg border px-1.5 py-0.5 text-[10px] font-semibold ${
              isDark
                ? "border-white/15 bg-white/5 text-zinc-300"
                : "border-slate-200 bg-slate-100 text-slate-700"
            }`}
          >
            <CommandIcon size={10} />K
          </span>
        </button>

        {/* Recent Chat History */}
        <div className="mt-5 mb-2 flex items-center justify-between px-1">
          <span
            className={`text-[11px] font-semibold uppercase tracking-wider ${
              isDark ? "text-zinc-400" : "text-slate-600"
            }`}
          >
            Recent History
          </span>
          <span
            className={`text-[11px] font-medium ${
              isDark ? "text-zinc-400" : "text-slate-600"
            }`}
          >
            {chats.length}/{MAX_CHATS}
          </span>
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          {chats.length === 0 ? (
            <div
              className={`rounded-2xl border border-dashed px-3 py-6 text-center text-xs ${
                isDark
                  ? "border-white/10 text-zinc-400"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              Start a conversation to save your recent sessions here.
            </div>
          ) : (
            chats.map((chat) => {
              const isActive = chat.id === activeChatId;
              return (
                <div
                  key={chat.id}
                  onClick={() => {
                    if (!isBusy) {
                      setActiveChatId(chat.id);
                      if (window.innerWidth < 1024) setSidebarOpen(false);
                    }
                  }}
                  className={`spring-bounce group flex cursor-pointer items-center gap-2 rounded-2xl border px-3 py-2.5 transition duration-300 hover:translate-x-0.5 ${
                    isActive
                      ? isDark
                        ? activeTheme.activeRowDark
                        : activeTheme.activeRowLight
                      : isDark
                        ? "border-transparent hover:border-white/10 hover:bg-white/5"
                        : "border-transparent hover:border-slate-200 hover:bg-slate-100/80"
                  }`}
                >
                  <MessageSquareIcon
                    size={15}
                    className={`shrink-0 ${
                      isActive
                        ? isDark
                          ? activeTheme.iconTextDark
                          : activeTheme.iconTextLight
                        : isDark
                          ? "text-zinc-400"
                          : "text-slate-500"
                    }`}
                  />
                  <span className="flex-1 truncate text-[13px] font-medium">
                    {chat.title}
                  </span>

                  {/* Hover Arrow Reveal + Delete */}
                  <span className="spring-bounce flex items-center gap-0.5">
                    <ArrowRightIcon
                      size={13}
                      className="spring-bounce -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-80"
                    />
                    <AnimatedButton
                      icon={Trash2Icon}
                      iconSize={13}
                      onClick={(e) => handleDeleteChat(e, chat.id)}
                      className={`spring-bounce inline-flex h-6 w-6 items-center justify-center rounded-lg opacity-0 transition duration-200 group-hover:opacity-85 hover:scale-110 hover:opacity-100 ${
                        isDark
                          ? "text-zinc-400 hover:bg-red-500/15 hover:text-red-300"
                          : "text-slate-500 hover:bg-red-50 hover:text-red-600"
                      }`}
                      aria-label={`Delete ${chat.title}`}
                    />
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Interactive Profile Footer & Bouncy Popover */}
        <div ref={profileBoxRef} className="relative mt-3 pt-2">
          {profileOpen && (
            <div
              className={`animate-pop-spring absolute right-0 bottom-full left-0 z-50 mb-2.5 rounded-2xl border p-3.5 backdrop-blur-md lg:backdrop-blur-xl ${
                isDark
                  ? "border-white/15 bg-zinc-950/75 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)]"
                  : "border-slate-300/80 bg-white/80 shadow-[0_20px_45px_-12px_rgba(15,23,42,0.18)]"
              }`}
            >
              {/* Dark / Light Mode Animated Toggle Switch */}
              <AnimatedButton
                icon={isDark ? MoonStarIcon : SunIcon}
                iconSize={16}
                iconClassName={`animate-pop-spring ${
                  isDark ? activeTheme.iconTextDark : "text-amber-500"
                }`}
                onClick={() => setIsDark((p) => !p)}
                className={`spring-bounce flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition duration-300 hover:scale-[1.02] active:scale-[0.97] ${
                  isDark
                    ? "border-white/10 bg-white/[0.05] text-zinc-100 hover:border-white/25 hover:bg-white/[0.08]"
                    : "border-slate-200 bg-white/70 text-slate-900 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <span className="flex-1 text-left">
                  {isDark ? "Dark Mode" : "Light Mode"}
                </span>
                <span
                  className={`spring-bounce relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors duration-300 ${
                    isDark
                      ? "border-white/15 bg-zinc-900/90"
                      : "border-slate-300 bg-slate-200/90"
                  }`}
                >
                  <span
                    className={`spring-bounce h-4.5 w-4.5 rounded-full shadow-md transition-transform duration-500 ${
                      isDark ? "translate-x-5" : "translate-x-0"
                    }`}
                    style={{
                      background: isDark
                        ? activeTheme.buttonGradient
                        : "linear-gradient(135deg, #fbbf24, #f59e0b)",
                      boxShadow: isDark
                        ? `0 0 10px ${activeTheme.beamColor1}`
                        : "0 0 10px rgba(245, 158, 11, 0.55)",
                    }}
                  />
                </span>
              </AnimatedButton>

              {/* 4 Accent Color Dots */}
              <div className="mt-3">
                <div
                  className={`mb-2 flex items-center justify-between text-[11px] font-semibold ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  <span>Accent Style</span>
                  <span className={isDark ? "text-zinc-200" : "text-slate-900"}>
                    {activeTheme.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 px-1">
                  {Object.values(UI_THEMES).map((t) => {
                    const selected = t.id === accentKey;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setAccentKey(t.id)}
                        title={t.name}
                        aria-label={`Select ${t.name} accent`}
                        className={`spring-bounce h-7 w-7 rounded-full transition duration-300 hover:scale-125 active:scale-95 ${
                          selected
                            ? `ring-2 ring-offset-2 ${t.dotRing} ${
                                isDark ? "ring-offset-zinc-900" : "ring-offset-white"
                              }`
                            : "opacity-80 hover:opacity-100"
                        }`}
                        style={{
                          background: t.dotStyle,
                          boxShadow: selected ? "0 0 14px rgba(255,255,255,0.28)" : undefined,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Social Links Row */}
              <div
                className={`mt-3 flex items-center justify-between border-t pt-2.5 ${
                  isDark ? "border-white/10" : "border-slate-200"
                }`}
              >
                <span
                  className={`text-[11px] font-medium ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  Connect
                </span>
                <div className="flex items-center gap-1.5">
                  <AnimatedAnchor
                    icon={GithubIcon}
                    iconSize={15}
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-zinc-200 hover:border-white/25"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                    }`}
                  />
                  <AnimatedAnchor
                    icon={TwitterIcon}
                    iconSize={15}
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter / X"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-zinc-200 hover:border-white/25"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                    }`}
                  />
                  <AnimatedAnchor
                    icon={GlobeIcon}
                    iconSize={15}
                    href="https://ai.google.dev"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Portfolio / Globe"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-zinc-200 hover:border-white/25"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <AnimatedButton
              icon={UserRoundIcon}
              iconSize={15}
              iconClassName={
                isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
              }
              onClick={() => setProfileOpen((p) => !p)}
              className={`spring-bounce group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-xl transition duration-300 hover:scale-105 active:scale-95 ${
                profileOpen
                  ? isDark
                    ? "border-white/30 bg-white/12 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                    : "border-slate-400 bg-white/90 text-slate-900 shadow-md"
                  : isDark
                    ? "border-white/12 bg-white/[0.04] text-zinc-100 hover:border-white/25 hover:bg-white/[0.09]"
                    : "border-slate-300/80 bg-white/60 text-slate-900 hover:border-slate-400 hover:bg-white/85"
              }`}
            >
              <span>Profile</span>
              <ChevronUpIcon
                size={14}
                className={`spring-bounce transition-transform duration-300 ${
                  profileOpen ? "rotate-180" : "group-hover:-translate-y-0.5"
                }`}
              />
            </AnimatedButton>
          </div>
        </div>
      </aside>

      {/* Full-Bleed Main Workspace (No Top Bar, Balanced Side Margins) */}
      <main
        className={`relative z-10 flex min-w-0 flex-1 flex-col transition-[padding] duration-300 ${
          sidebarOpen ? "px-4 sm:px-8" : "px-4 sm:px-10 lg:px-16"
        }`}
      >
        <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col">
          {messages.length === 0 ? (
            /* Empty State Centerpiece — fits cleanly on one screen on both mobile & desktop */
            <section className="flex flex-1 flex-col items-center justify-center overflow-hidden px-1 pt-8 pb-24 text-center sm:px-2 sm:pt-3">
              <div className="animate-pop-spring" style={{ animationDelay: "40ms" }}>
                <EnergyOrb
                  size="lg"
                  isActive={isOrbActive}
                  isTyping={isTyping}
                  typingTick={input.length}
                  theme={activeTheme}
                  isDark={isDark}
                />
              </div>

              {/* Bold Gradient Heading */}
              <h1
                className={`animate-pop-spring mt-4 bg-gradient-to-r bg-clip-text text-[1.45rem] font-extrabold tracking-tight text-transparent sm:text-4xl ${
                  isDark ? activeTheme.headingGradient : activeTheme.headingGradientLight
                }`}
                style={{ animationDelay: "110ms" }}
              >
                How can I illuminate your ideas?
              </h1>

              {/* 2x2 Grid of Compact Transparent Frosted Glass Suggestion Cards */}
              <div className="mt-4 grid w-full max-w-3xl grid-cols-2 gap-2 sm:mt-5 sm:gap-3.5">
                {SUGGESTIONS.map((item, idx) => (
                  <AnimatedButton
                    key={item.id}
                    icon={item.icon}
                    iconSize={16}
                    iconClassName={
                      isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                    }
                    onClick={() => runPrompt(item.prompt)}
                    style={{ animationDelay: `${170 + idx * 65}ms` }}
                    className={`spring-bounce animate-pop-spring group flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:scale-[1.03] active:scale-[0.96] sm:gap-3.5 sm:rounded-2xl sm:px-4 sm:py-3.5 ${
                      isDark
                        ? "border-white/10 bg-white/[0.03] text-zinc-100 hover:border-white/25 hover:bg-white/[0.07]"
                        : "border-slate-300/70 bg-white/40 text-slate-900 hover:border-slate-400 hover:bg-white/70"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold sm:text-sm">
                        {item.title}
                      </div>
                      <div
                        className={`mt-0.5 hidden text-xs leading-snug sm:block ${
                          isDark ? "text-zinc-300/90" : "text-slate-600"
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRightIcon
                      size={15}
                      className={`spring-bounce hidden shrink-0 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-80 sm:block ${
                        isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                      }`}
                    />
                  </AnimatedButton>
                ))}
              </div>
            </section>
          ) : (
            /* Rich Chat Feed */
            <section className="flex-1 space-y-5 overflow-y-auto px-3 pt-16 pb-36 sm:px-5 lg:pt-6">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const isLast = idx === messages.length - 1;

                return isUser ? (
                  /* Redesigned User Message Box */
                  <div
                    key={msg.id}
                    className="animate-pop-spring flex justify-end"
                  >
                    <div
                      className="max-w-[85%] rounded-3xl rounded-br-md p-[1px] shadow-lg sm:max-w-[68%]"
                      style={{ backgroundImage: activeTheme.borderGradient }}
                    >
                      <div
                        className={`rounded-[calc(1.5rem-1px)] rounded-br-[5px] px-4 py-3 backdrop-blur-md lg:backdrop-blur-xl ${
                          isDark ? "text-zinc-100" : "text-slate-900"
                        }`}
                        style={{
                          background: isDark
                            ? activeTheme.userBgDark
                            : activeTheme.userBgLight,
                        }}
                      >
                        <div className="mb-1 flex items-center justify-between gap-4">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                              isDark
                                ? activeTheme.iconTextDark
                                : activeTheme.iconTextLight
                            }`}
                          >
                            <UserRoundIcon size={12} />
                            You
                          </span>
                          {msg.timestamp && (
                            <span
                              className={`text-[10px] ${
                                isDark ? "text-zinc-400" : "text-slate-500"
                              }`}
                            >
                              {formatTime(msg.timestamp)}
                            </span>
                          )}
                        </div>
                        <FormattedText
                          text={msg.text}
                          theme={activeTheme}
                          isDark={isDark}
                          isStreaming={false}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Redesigned Editorial AI Response Box */
                  <div key={msg.id} className="animate-pop-spring flex justify-start">
                    <div
                      className={`w-full overflow-hidden rounded-3xl rounded-tl-md border backdrop-blur-md lg:backdrop-blur-xl ${
                        isDark
                          ? "border-white/12 text-zinc-100 shadow-[0_22px_52px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.07)]"
                          : "border-slate-300/80 text-slate-900 shadow-[0_18px_42px_-14px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)]"
                      }`}
                      style={{
                        background: isDark
                          ? activeTheme.aiBgDark
                          : activeTheme.aiBgLight,
                      }}
                    >
                      {/* AI Card Header Strip */}
                      <div
                        className={`flex items-center justify-between border-b px-4 py-2.5 sm:px-5 ${
                          isDark
                            ? "border-white/8 bg-white/[0.02]"
                            : "border-slate-200/80 bg-slate-50/70"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <EnergyOrb
                            size="sm"
                            isActive={streamingMsgId === msg.id}
                            theme={activeTheme}
                            isDark={isDark}
                          />
                          <span className="text-xs font-bold tracking-wide">
                            Novi AI
                          </span>
                          <span
                            className={`hidden rounded-full border px-2 py-0.5 text-[10px] font-medium sm:inline-block ${
                              isDark
                                ? "border-white/10 bg-white/5 text-zinc-300"
                                : "border-slate-200 bg-white text-slate-600"
                            }`}
                          >
                            {activeTheme.name}
                          </span>
                        </div>
                        {msg.timestamp && (
                          <span
                            className={`text-[11px] font-medium ${
                              isDark ? "text-zinc-400" : "text-slate-500"
                            }`}
                          >
                            {formatTime(msg.timestamp)}
                          </span>
                        )}
                      </div>

                      {/* AI Card Markdown Body */}
                      <div className="px-4 py-3.5 sm:px-5 sm:py-4">
                        <FormattedText
                          text={msg.text}
                          theme={activeTheme}
                          isDark={isDark}
                          isStreaming={streamingMsgId === msg.id}
                        />
                      </div>

                      {/* AI Card Action Footer */}
                      {msg.complete && (
                        <div
                          className={`flex flex-wrap items-center gap-1.5 border-t px-4 py-2.5 sm:px-5 ${
                            isDark
                              ? "border-white/8 bg-white/[0.02]"
                              : "border-slate-200/80 bg-slate-50/60"
                          }`}
                        >
                          <AnimatedButton
                            icon={copiedId === msg.id ? CheckIcon : CopyIcon}
                            iconSize={13}
                            onClick={() => handleCopyMessage(msg.id, msg.text)}
                            className={`spring-bounce inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium transition duration-300 hover:scale-105 active:scale-95 ${
                              isDark
                                ? "border-white/10 bg-white/5 text-zinc-200 hover:border-white/25"
                                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                            }`}
                          >
                            <span>{copiedId === msg.id ? "Copied" : "Copy"}</span>
                          </AnimatedButton>

                          <AnimatedButton
                            icon={ThumbsUpIcon}
                            iconSize={13}
                            onClick={() => handleFeedback(msg.id, "up")}
                            className={`spring-bounce inline-flex h-7 w-7 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
                              msg.feedback === "up"
                                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-400"
                                : isDark
                                  ? "border-white/10 bg-white/5 text-zinc-300 hover:text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:text-slate-950"
                            }`}
                            aria-label="Thumbs up"
                          />

                          <AnimatedButton
                            icon={ThumbsDownIcon}
                            iconSize={13}
                            onClick={() => handleFeedback(msg.id, "down")}
                            className={`spring-bounce inline-flex h-7 w-7 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
                              msg.feedback === "down"
                                ? "border-rose-400/60 bg-rose-500/20 text-rose-400"
                                : isDark
                                  ? "border-white/10 bg-white/5 text-zinc-300 hover:text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:text-slate-950"
                            }`}
                            aria-label="Thumbs down"
                          />

                          {isLast && !isBusy && (
                            <AnimatedButton
                              icon={RotateCcwIcon}
                              iconSize={13}
                              onClick={handleRetryLast}
                              className={`spring-bounce ml-auto inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium transition duration-300 hover:scale-105 active:scale-95 ${
                                isDark
                                  ? "border-white/10 bg-white/5 text-zinc-200 hover:border-white/25"
                                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                              }`}
                            >
                              <span>Regenerate</span>
                            </AnimatedButton>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Reasoning Indicator with Compact EnergyOrb */}
              {isThinking && (
                <div className="animate-pop-spring flex items-center gap-3">
                  <EnergyOrb
                    size="sm"
                    isActive
                    theme={activeTheme}
                    isDark={isDark}
                  />
                  <div
                    className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md lg:backdrop-blur-xl ${
                      isDark
                        ? "border-white/10 bg-zinc-900/80 text-zinc-100"
                        : "border-slate-200 bg-white/95 text-slate-900 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="novi-dot h-2 w-2 rounded-full bg-cyan-400" />
                      <span className="novi-dot h-2 w-2 rounded-full bg-indigo-400" />
                      <span className="novi-dot h-2 w-2 rounded-full bg-amber-300" />
                    </div>
                    <span className="text-xs font-semibold tracking-wide">
                      Reasoning
                    </span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </section>
          )}
        </div>
      </main>

      {/* Floating Pill-Shaped Input Dock (aligned dynamically with sidebar state) */}
      <div
        className={`spring-bounce pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pt-10 pb-4 transition-[padding] duration-500 ${
          sidebarOpen ? "sm:px-8 lg:pl-[19.5rem]" : "sm:px-10 lg:px-16"
        }`}
        style={{
          background: isDark
            ? "linear-gradient(to top, #09090B 50%, rgba(9,9,11,0.65) 80%, transparent 100%)"
            : "linear-gradient(to top, #F4F5F8 50%, rgba(244,245,248,0.65) 80%, transparent 100%)",
        }}
      >
        <div
          className="animate-pop-spring pointer-events-auto w-full max-w-5xl"
          style={{ animationDelay: "260ms" }}
        >
          {attachedFile && (
            <div
              className={`animate-pop-spring mb-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-xl ${
                isDark
                  ? "border-white/15 bg-zinc-900/90 text-zinc-100"
                  : "border-slate-300 bg-white text-slate-900 shadow-xs"
              }`}
            >
              <PaperclipIcon size={13} />
              <span className="max-w-[220px] truncate">{attachedFile.name}</span>
              <AnimatedButton
                icon={XIcon}
                iconSize={13}
                onClick={() => setAttachedFile(null)}
                className="spring-bounce inline-flex items-center justify-center opacity-70 hover:scale-110 hover:opacity-100"
                aria-label="Remove attachment"
              />
            </div>
          )}

          {/* Clean Frosted Pill Input Dock with Focus Border Glow */}
          <div
            style={{ "--focus-glow": activeTheme.beamColor1 }}
            className={`input-pill-box flex items-end gap-2 rounded-[28px] border px-3 py-2 backdrop-blur-md lg:backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
              isDark
                ? "border-white/15 bg-zinc-950/75 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.65)]"
                : "border-slate-300/90 bg-white/85 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
            }`}
          >
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.js,.jsx,.ts,.tsx,.css,.json,.py,.html"
                className="hidden"
                onChange={handleFileAttach}
              />

              <AnimatedButton
                icon={PaperclipIcon}
                iconSize={18}
                onClick={() => fileInputRef.current?.click()}
                className={`spring-bounce inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300 hover:scale-110 active:scale-95 ${
                  isDark
                    ? "text-zinc-300 hover:bg-white/10 hover:text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
                aria-label="Attach file"
              />

              <div className="relative min-w-0 flex-1">
                {input.length > 0 && (
                  <div
                    ref={mirrorRef}
                    aria-hidden="true"
                    className={`input-sync-font pointer-events-none absolute inset-0 max-h-32 overflow-hidden whitespace-pre-wrap break-words py-2 text-[15px] leading-snug ${
                      isDark ? "text-zinc-100" : "text-slate-900"
                    }`}
                  >
                    <span>{input.slice(0, -1)}</span>
                    {input.slice(-1) === "\n" ? (
                      "\n\u200b"
                    ) : input.slice(-1) === " " ? (
                      " "
                    ) : (
                      <span
                        key={input.length}
                        className="char-glow-bounce inline-block"
                        style={{ "--char-glow": activeTheme.beamColor1 }}
                      >
                        {input.slice(-1)}
                      </span>
                    )}
                  </div>
                )}

                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={handleInputChange}
                  onScroll={(e) => {
                    if (mirrorRef.current) {
                      mirrorRef.current.scrollTop = e.target.scrollTop;
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      runPrompt(input);
                    }
                  }}
                  placeholder={isListening ? "Listening…" : "Ask Novi anything…"}
                  disabled={isBusy}
                  className={`input-sync-font relative z-10 block max-h-32 w-full resize-none bg-transparent py-2 text-[15px] leading-snug outline-none ${
                    input.length > 0
                      ? isDark
                        ? "text-transparent caret-cyan-300 selection:bg-cyan-400/25"
                        : "text-transparent caret-indigo-600 selection:bg-indigo-500/20"
                      : isDark
                        ? "text-zinc-100 placeholder:text-zinc-400"
                        : "text-slate-900 placeholder:text-slate-500"
                  }`}
                />
              </div>

              <AnimatedButton
                icon={isListening ? MicOffIcon : MicIcon}
                iconSize={18}
                onClick={handleVoiceToggle}
                className={`spring-bounce inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300 hover:scale-110 active:scale-95 ${
                  isListening
                    ? "animate-pulse bg-rose-500/20 text-rose-400"
                    : isDark
                      ? "text-zinc-300 hover:bg-white/10 hover:text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
                aria-label="Voice input"
              />

              {isBusy ? (
                <AnimatedButton
                  icon={CircleStopIcon}
                  iconSize={19}
                  onClick={stopGeneration}
                  className="spring-bounce inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg transition duration-300 hover:scale-110 active:scale-95"
                  aria-label="Stop response"
                />
              ) : (
                <AnimatedButton
                  icon={SendHorizontalIcon}
                  iconSize={18}
                  onClick={() => runPrompt(input)}
                  disabled={!input.trim()}
                  className="spring-bounce inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-lg transition duration-300 hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ background: activeTheme.buttonGradient }}
                  aria-label="Send message"
                />
              )}
            </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
