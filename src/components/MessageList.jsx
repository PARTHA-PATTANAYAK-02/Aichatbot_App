import {
  CheckIcon,
  CopyIcon,
  RotateCcwIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  UserRoundIcon,
} from "@animateicons/react/lucide";
import { formatTime } from "../utils/storage";
import { AnimatedButton } from "./AnimatedPrimitives";
import FormattedText from "./MarkdownRenderer";
import PodBot3D from "./PodBot3D";

export default function MessageList({
  messages,
  activeTheme,
  isDark,
  streamingMsgId,
  copiedId,
  onCopy,
  onFeedback,
  onRetryLast,
  isBusy,
  isThinking,
  chatEndRef,
}) {
  return (
    <section className="flex-1 space-y-5 pt-16 pb-40 lg:pt-8">
      {messages.map((msg, idx) => {
        const isUser = msg.role === "user";
        const isLast = idx === messages.length - 1;

        return isUser ? (
          <div key={msg.id} className="animate-pop-spring flex justify-end">
            <div
              className={`max-w-[85%] rounded-3xl rounded-br-md border px-4 py-3 backdrop-blur-md lg:backdrop-blur-xl sm:max-w-[70%] ${
                isDark
                  ? "border-white/14 bg-white/[0.06] text-zinc-100 shadow-[0_14px_32px_-14px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)]"
                  : "border-slate-300/80 bg-white/75 text-slate-900 shadow-[0_12px_28px_-14px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between gap-4">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase ${
                    isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                  }`}
                >
                  <UserRoundIcon size={12} />
                  You
                </span>
                {msg.timestamp && (
                  <span
                    className={`text-[10px] font-medium ${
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
        ) : (
          <div key={msg.id} className="animate-pop-spring flex justify-start">
            <div
              className={`min-w-0 max-w-[94%] overflow-hidden rounded-3xl rounded-tl-md border px-4 py-3.5 backdrop-blur-md lg:backdrop-blur-xl sm:max-w-[82%] sm:px-5 ${
                isDark
                  ? "border-white/12 bg-white/[0.035] text-zinc-100 shadow-[0_16px_38px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]"
                  : "border-slate-300/80 bg-white/80 text-slate-900 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)]"
              }`}
            >
                <div className="mb-2 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <PodBot3D
                      size="sm"
                      isActive={streamingMsgId === msg.id}
                      theme={activeTheme}
                      isDark={isDark}
                    />
                    <span
                      className={`text-[11px] font-bold tracking-wider uppercase ${
                        isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                      }`}
                    >
                      Novi AI
                    </span>
                  </div>
                  {msg.timestamp && (
                    <span
                      className={`text-[10px] font-medium ${
                        isDark ? "text-zinc-400" : "text-slate-500"
                      }`}
                    >
                      {formatTime(msg.timestamp)}
                    </span>
                  )}
                </div>

                <div>
                  <FormattedText
                    text={msg.text}
                    theme={activeTheme}
                    isDark={isDark}
                    isStreaming={streamingMsgId === msg.id}
                  />
                </div>

                {msg.complete && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-1">
                    <AnimatedButton
                      icon={copiedId === msg.id ? CheckIcon : CopyIcon}
                      iconSize={13}
                      onClick={() => onCopy(msg.id, msg.text)}
                      className={`spring-bounce inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium transition duration-300 hover:scale-105 active:scale-95 ${
                        isDark
                          ? "border-white/12 bg-white/[0.05] text-zinc-200 hover:border-white/25"
                          : "border-slate-200 bg-white/80 text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <span>{copiedId === msg.id ? "Copied" : "Copy"}</span>
                    </AnimatedButton>

                    <AnimatedButton
                      icon={ThumbsUpIcon}
                      iconSize={13}
                      onClick={() => onFeedback(msg.id, "up")}
                      className={`spring-bounce inline-flex h-7 w-7 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
                        msg.feedback === "up"
                          ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-400"
                          : isDark
                            ? "border-white/12 bg-white/[0.05] text-zinc-300 hover:text-white"
                            : "border-slate-200 bg-white/80 text-slate-700 hover:text-slate-950"
                      }`}
                      aria-label="Thumbs up"
                    />

                    <AnimatedButton
                      icon={ThumbsDownIcon}
                      iconSize={13}
                      onClick={() => onFeedback(msg.id, "down")}
                      className={`spring-bounce inline-flex h-7 w-7 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
                        msg.feedback === "down"
                          ? "border-rose-400/60 bg-rose-500/20 text-rose-400"
                          : isDark
                            ? "border-white/12 bg-white/[0.05] text-zinc-300 hover:text-white"
                            : "border-slate-200 bg-white/80 text-slate-700 hover:text-slate-950"
                      }`}
                      aria-label="Thumbs down"
                    />

                    {isLast && !isBusy && (
                      <AnimatedButton
                        icon={RotateCcwIcon}
                        iconSize={13}
                        onClick={onRetryLast}
                        className={`spring-bounce ml-auto inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium transition duration-300 hover:scale-105 active:scale-95 ${
                          isDark
                            ? "border-white/12 bg-white/[0.05] text-zinc-200 hover:border-white/25"
                            : "border-slate-200 bg-white/80 text-slate-800 hover:border-slate-300"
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

      {isThinking && (
        <div className="animate-pop-spring flex justify-start">
          <div
            className={`w-full max-w-[94%] rounded-3xl rounded-tl-md border px-4 py-3.5 backdrop-blur-md lg:backdrop-blur-xl sm:max-w-[76%] sm:px-5 ${
              isDark
                ? "border-white/12 bg-white/[0.035] text-zinc-100 shadow-[0_16px_38px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]"
                : "border-slate-300/80 bg-white/80 text-slate-900 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <PodBot3D size="sm" isActive theme={activeTheme} isDark={isDark} />
                <span
                  className={`text-[11px] font-bold tracking-wider uppercase ${
                    isDark ? activeTheme.iconTextDark : activeTheme.iconTextLight
                  }`}
                >
                  Novi AI
                </span>
                <span
                  className="orbit-ring-spin inline-block h-3.5 w-3.5 rounded-full border-2 border-transparent"
                  style={{
                    borderTopColor: activeTheme.beamColor1,
                    borderRightColor: activeTheme.beamColor2,
                  }}
                  aria-hidden="true"
                />
                <span
                  className={`text-xs font-medium ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Thinking…
                </span>
              </div>
            </div>

            {/* Shimmer Skeleton Wave Lines */}
            <div
              className="space-y-2.5"
              style={{
                "--shimmer-color": isDark
                  ? `${activeTheme.beamColor1}38`
                  : `${activeTheme.beamColor1}30`,
              }}
            >
              <div
                className={`shimmer-bar h-2.5 w-[82%] rounded-full ${
                  isDark ? "bg-white/[0.06]" : "bg-slate-200/80"
                }`}
              />
              <div
                className={`shimmer-bar h-2.5 w-[94%] rounded-full ${
                  isDark ? "bg-white/[0.05]" : "bg-slate-200/70"
                }`}
              />
              <div
                className={`shimmer-bar h-2.5 w-[56%] rounded-full ${
                  isDark ? "bg-white/[0.04]" : "bg-slate-200/60"
                }`}
              />
            </div>
          </div>
        </div>
      )}

      <div ref={chatEndRef} />
    </section>
  );
}
