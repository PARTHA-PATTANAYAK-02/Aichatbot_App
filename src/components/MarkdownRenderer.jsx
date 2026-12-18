import { useState } from "react";
import { CheckIcon, CopyIcon } from "@animateicons/react/lucide";
import { AnimatedButton } from "./AnimatedPrimitives";

const CODE_KEYWORDS = new Set([
  "abstract", "as", "async", "await", "boolean", "break", "byte", "case",
  "catch", "char", "class", "const", "continue", "default", "def", "delete",
  "do", "double", "elif", "else", "enum", "export", "extends", "false",
  "False", "final", "finally", "float", "for", "from", "function", "if",
  "implements", "import", "in", "instanceof", "int", "interface", "is",
  "let", "long", "match", "new", "none", "None", "not", "null", "or",
  "package", "pass", "private", "protected", "public", "return", "short",
  "static", "struct", "super", "switch", "this", "throw", "throws", "true",
  "True", "try", "typeof", "undefined", "uniform", "using", "var", "varying",
  "void", "while", "with", "yield", "SELECT", "FROM", "WHERE", "INSERT",
  "UPDATE", "DELETE", "JOIN", "GROUP", "ORDER", "BY", "LIMIT",
]);

const HASH_COMMENT_LANGS = new Set([
  "python", "py", "bash", "sh", "zsh", "shell", "yaml", "yml", "toml", "ruby",
  "rb", "perl", "r", "dockerfile", "makefile",
]);

function highlightLineTokens(line, isDark, inBlockCommentRef, language = "") {
  if (!line) return "\u00A0";

  const palette = isDark
    ? {
        comment: "#7d8590",
        string: "#a5d6ff",
        keyword: "#ff7b72",
        type: "#ffa657",
        func: "#d2a8ff",
        number: "#79c0ff",
        annotation: "#f2cc60",
        operator: "#94a3b8",
        plain: "#e6edf3",
      }
    : {
        comment: "#6e7781",
        string: "#0a3069",
        keyword: "#cf222e",
        type: "#953800",
        func: "#8250df",
        number: "#0550ae",
        annotation: "#9a6700",
        operator: "#57606a",
        plain: "#1f2328",
      };

  const nodes = [];
  let i = 0;

  while (i < line.length) {
    if (inBlockCommentRef.current) {
      const endIdx = line.indexOf("*/", i);
      if (endIdx === -1) {
        nodes.push(
          <span key={i} style={{ color: palette.comment }} className="italic">
            {line.slice(i)}
          </span>
        );
        return nodes;
      }
      nodes.push(
        <span key={i} style={{ color: palette.comment }} className="italic">
          {line.slice(i, endIdx + 2)}
        </span>
      );
      inBlockCommentRef.current = false;
      i = endIdx + 2;
      continue;
    }

    const rest = line.slice(i);

    if (rest.startsWith("/*")) {
      const endIdx = line.indexOf("*/", i + 2);
      if (endIdx === -1) {
        inBlockCommentRef.current = true;
        nodes.push(
          <span key={i} style={{ color: palette.comment }} className="italic">
            {rest}
          </span>
        );
        return nodes;
      }
      nodes.push(
        <span key={i} style={{ color: palette.comment }} className="italic">
          {line.slice(i, endIdx + 2)}
        </span>
      );
      i = endIdx + 2;
      continue;
    }

    const isHashLang = HASH_COMMENT_LANGS.has((language || "").toLowerCase());
    if (rest.startsWith("//") || (isHashLang && rest.startsWith("#"))) {
      nodes.push(
        <span key={i} style={{ color: palette.comment }} className="italic">
          {rest}
        </span>
      );
      return nodes;
    }

    const strMatch = rest.match(/^(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/);
    if (strMatch) {
      nodes.push(
        <span key={i} style={{ color: palette.string }}>
          {strMatch[0]}
        </span>
      );
      i += strMatch[0].length;
      continue;
    }

    const annMatch = rest.match(/^@[A-Za-z_][A-Za-z0-9_]*/);
    if (annMatch) {
      nodes.push(
        <span key={i} style={{ color: palette.annotation }}>
          {annMatch[0]}
        </span>
      );
      i += annMatch[0].length;
      continue;
    }

    const numMatch = rest.match(/^(?:0x[0-9a-fA-F]+|\b\d+(?:\.\d+)?[fFdDlL]?\b)/);
    if (numMatch) {
      nodes.push(
        <span key={i} style={{ color: palette.number }}>
          {numMatch[0]}
        </span>
      );
      i += numMatch[0].length;
      continue;
    }

    const wordMatch = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      const after = line.slice(i + word.length);
      let color = palette.plain;
      if (CODE_KEYWORDS.has(word)) {
        color = palette.keyword;
      } else if (/^\s*\(/.test(after)) {
        color = palette.func;
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        color = palette.type;
      }
      nodes.push(
        <span key={i} style={{ color }}>
          {word}
        </span>
      );
      i += word.length;
      continue;
    }

    const opMatch = rest.match(/^[{}()[\].,:;+\-*/=<>!&|?]+/);
    if (opMatch) {
      nodes.push(
        <span key={i} style={{ color: palette.operator }}>
          {opMatch[0]}
        </span>
      );
      i += opMatch[0].length;
      continue;
    }

    const wsMatch = rest.match(/^\s+/);
    const chunk = wsMatch ? wsMatch[0] : rest[0];
    nodes.push(chunk);
    i += chunk.length;
  }

  return nodes;
}

export function CodeBlock({ language, code, isDark = true, theme }) {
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

  const lines = code.split("\n");
  const commentState = { current: false };
  const highlightedLines = lines.map((line) =>
    highlightLineTokens(line, isDark, commentState, language)
  );

  return (
    <div
      className={`my-3 overflow-hidden rounded-2xl border shadow-lg ${
        isDark
          ? "border-white/12 bg-[#0d1117] text-[#e6edf3]"
          : "border-slate-300/85 bg-[#f8fafc] text-[#1f2328]"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-3.5 py-2 ${
          isDark
            ? "border-white/10 bg-white/[0.035]"
            : "border-slate-200/90 bg-slate-100/80"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          </span>
          <span
            className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
              isDark
                ? theme?.iconTextDark || "text-sky-300"
                : theme?.iconTextLight || "text-indigo-600"
            }`}
          >
            {language || "code"}
          </span>
          <span
            className={`text-[10px] font-medium ${
              isDark ? "text-zinc-500" : "text-slate-400"
            }`}
          >
            {lines.length} {lines.length === 1 ? "line" : "lines"}
          </span>
        </div>

        <AnimatedButton
          icon={copied ? CheckIcon : CopyIcon}
          iconSize={13}
          onClick={handleCopy}
          className={`spring-bounce inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition hover:scale-105 active:scale-95 ${
            isDark
              ? "border-white/15 bg-white/5 text-zinc-100 hover:border-sky-400/50 hover:bg-sky-400/15"
              : "border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:bg-indigo-50"
          }`}
          aria-label="Copy code snippet"
        >
          <span>{copied ? "Copied" : "Copy"}</span>
        </AnimatedButton>
      </div>

      <div className="overflow-x-auto py-3 font-mono text-[13px] leading-[1.65]">
        <table className="w-full border-collapse">
          <tbody>
            {highlightedLines.map((content, idx) => (
              <tr
                key={idx}
                className={
                  isDark ? "hover:bg-white/[0.03]" : "hover:bg-slate-200/45"
                }
              >
                <td
                  className={`w-10 select-none border-r pr-3 pl-3.5 text-right align-top text-[11px] tabular-nums ${
                    isDark
                      ? "border-white/[0.07] text-zinc-500/80"
                      : "border-slate-200 text-slate-400"
                  }`}
                >
                  {idx + 1}
                </td>
                <td className="whitespace-pre pr-4 pl-3.5 align-top">
                  {content}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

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

export default function FormattedText({
  text,
  theme,
  isDark,
  isStreaming = false,
}) {
  const safeText = typeof text === "string" ? text : "";
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g;
  const segments = [];
  let cursor = 0;
  let match;

  while ((match = fenceRegex.exec(safeText)) !== null) {
    if (match.index > cursor) {
      segments.push({ type: "text", value: safeText.slice(cursor, match.index) });
    }
    segments.push({
      type: "code",
      language: match[1],
      value: match[2].replace(/\n$/, ""),
    });
    cursor = match.index + match[0].length;
  }

  if (cursor < safeText.length) {
    segments.push({ type: "text", value: safeText.slice(cursor) });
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
              <span className="min-w-0 flex-1">
                {renderInline(b, theme, isDark)}
              </span>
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
              isDark ? "border-white/12" : "border-slate-200"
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
          <CodeBlock
            key={i}
            language={seg.language}
            code={seg.value}
            isDark={isDark}
            theme={theme}
          />
        ) : (
          <div key={i}>{renderMarkdownBlock(seg.value, i)}</div>
        )
      )}
      {isStreaming && (
        <span
          className="ml-1.5 inline-block h-2.5 w-2.5 animate-pulse rounded-full align-middle"
          style={{
            background: theme.beamColor1,
            boxShadow: `0 0 8px ${theme.beamColor1}`,
          }}
        />
      )}
    </div>
  );
}
