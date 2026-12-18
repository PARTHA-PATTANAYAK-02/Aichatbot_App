import { useRef, useState } from "react";
import {
  ArrowUpIcon,
  CircleStopIcon,
  PaperclipIcon,
  XIcon,
} from "@animateicons/react/lucide";
import { AnimatedButton } from "./AnimatedPrimitives";

/**
 * 3D Iridescent Glass Composer Card inspired by modern AI studios:
 * renders centered inside the hero on empty state and docks cleanly at the bottom during active chat.
 */
export default function ComposerDock({
  input,
  onInputChange,
  onSend,
  onStop,
  isBusy,
  isTyping = false,
  isDark,
  activeTheme,
  attachedFile,
  onFileAttach,
  onClearFile,
  inputRef,
  centered = false,
}) {
  const mirrorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const showGradientBorder = isTyping || isFocused;

  return (
    <div
      className={
        centered
          ? "animate-pop-spring w-full max-w-2xl text-left"
          : "animate-pop-spring pointer-events-auto w-full max-w-5xl"
      }
      style={{ animationDelay: centered ? "170ms" : "120ms" }}
    >
      {attachedFile && (
        <div
          className={`animate-pop-spring mb-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${
            isDark
              ? "border-white/15 bg-zinc-900/80 text-zinc-100"
              : "border-slate-300 bg-white/85 text-slate-900 shadow-xs"
          }`}
        >
          <PaperclipIcon size={13} />
          <span className="max-w-[220px] truncate">{attachedFile.name}</span>
          <AnimatedButton
            icon={XIcon}
            iconSize={13}
            onClick={onClearFile}
            className="spring-bounce inline-flex items-center justify-center opacity-70 hover:scale-110 hover:opacity-100"
            aria-label="Remove attachment"
          />
        </div>
      )}

      {/* Gradient Border Wrapper (masked border-only ring — interior stays translucent 3D glass) */}
      <div
        className="spring-bounce relative rounded-[25px] transition-[box-shadow,transform] duration-300"
        style={{
          boxShadow: isTyping
            ? `0 0 30px -6px ${activeTheme.beamColor1}, 0 0 18px -6px ${activeTheme.beamColor2}, 0 20px 44px -16px rgba(0,0,0,0.45)`
            : isFocused
              ? `0 0 20px -8px ${activeTheme.beamColor1}bb, 0 16px 36px -16px rgba(0,0,0,0.35)`
              : "none",
          transform: isTyping ? "translateY(-1px) scale(1.005)" : "translateY(0) scale(1)",
        }}
      >
        {/* Hollow 1.5px Border Ring Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[25px] p-[1.5px] transition-opacity duration-300"
          style={{
            background: showGradientBorder
              ? `linear-gradient(135deg, ${activeTheme.beamColor1}, ${activeTheme.beamColor2}, ${activeTheme.beamColor1})`
              : isDark
                ? "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))"
                : "linear-gradient(135deg, rgba(148,163,184,0.6), rgba(148,163,184,0.3))",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Almost-Transparent 3D Crystal Glass Card Container */}
        <div
          className={`input-pill-box relative z-10 rounded-[25px] px-4 pt-3 pb-2.5 backdrop-blur-md lg:backdrop-blur-xl transition-colors duration-300 ${
            isDark ? "composer-glass-dark" : "composer-glass-light"
          }`}
        >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.md,.js,.jsx,.ts,.tsx,.css,.json,.py,.html"
          className="hidden"
          onChange={onFileAttach}
        />

        {/* Synced Animated Typing Input */}
        <div className="relative min-w-0">
          {input.length > 0 && (
            <div
              ref={mirrorRef}
              aria-hidden="true"
              className={`input-sync-font pointer-events-none absolute inset-0 max-h-28 overflow-hidden whitespace-pre-wrap break-words py-1 text-[15px] leading-snug ${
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
            rows={centered ? 2 : 1}
            value={input}
            onChange={onInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onScroll={(e) => {
              if (mirrorRef.current) {
                mirrorRef.current.scrollTop = e.target.scrollTop;
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder="Ask me anything…"
            disabled={isBusy}
            className={`input-sync-font relative z-10 block max-h-28 w-full resize-none bg-transparent py-1 text-[15px] leading-snug outline-none ${
              input.length > 0
                ? isDark
                  ? "text-transparent caret-sky-300 selection:bg-sky-400/25"
                  : "text-transparent caret-indigo-600 selection:bg-indigo-500/20"
                : isDark
                  ? "text-zinc-100 placeholder:text-zinc-400"
                  : "text-slate-900 placeholder:text-slate-500"
            }`}
          />
        </div>

        {/* LIX-Style Bottom Action Bar Inside Composer */}
        <div className="mt-2 flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            <AnimatedButton
              icon={PaperclipIcon}
              iconSize={14}
              onClick={() => fileInputRef.current?.click()}
              className={`spring-bounce inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition duration-300 hover:scale-105 active:scale-95 ${
                isDark
                  ? "border-white/12 bg-white/[0.05] text-zinc-200 hover:border-white/25 hover:bg-white/10"
                  : "border-slate-300/80 bg-white/75 text-slate-800 hover:border-slate-400 hover:bg-white"
              }`}
              aria-label="Import file"
            >
              <span>Attach</span>
            </AnimatedButton>
          </div>

          <div className="flex items-center gap-2">
            {isBusy ? (
              <AnimatedButton
                icon={CircleStopIcon}
                iconSize={18}
                onClick={onStop}
                className="spring-bounce inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg transition duration-300 hover:scale-110 active:scale-90"
                aria-label="Stop response"
              />
            ) : (
              <AnimatedButton
                icon={ArrowUpIcon}
                iconSize={18}
                onClick={onSend}
                disabled={!input.trim()}
                className="spring-bounce inline-flex h-9 w-9 items-center justify-center rounded-full text-white shadow-lg transition duration-300 hover:scale-110 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: activeTheme.buttonGradient }}
                aria-label="Send message"
              />
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
