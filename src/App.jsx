import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon } from "@animateicons/react/lucide";
import {
  SUGGESTIONS,
  UI_THEMES,
  buildMockReply,
} from "./constants/themes";
import { streamGeminiReply } from "./services/gemini";
import {
  MAX_CHATS,
  loadSavedAccent,
  loadSavedChats,
  loadSavedDark,
  persistAccent,
  persistChats,
  persistDark,
} from "./utils/storage";
import { AnimatedButton } from "./components/AnimatedPrimitives";
import ComposerDock from "./components/ComposerDock";
import GlassBackground from "./components/GlassBackground";
import MessageList from "./components/MessageList";
import PodBot3D from "./components/PodBot3D";
import SidebarRail from "./components/SidebarRail";
import WelcomeSplash from "./components/WelcomeSplash";

export default function App() {
  const [isDark, setIsDark] = useState(() => loadSavedDark());
  const [accentKey, setAccentKey] = useState(() => loadSavedAccent());
  const [chats, setChats] = useState(() => loadSavedChats());
  const [activeChatId, setActiveChatId] = useState(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [welcomePhase, setWelcomePhase] = useState("showing"); // "showing" | "exiting" | "done"

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);

  const inputRef = useRef(null);
  const chatEndRef = useRef(null);
  const typingTimerRef = useRef(null);
  const streamTimerRef = useRef(null);
  const streamBufferRef = useRef({
    target: "",
    cursor: 0,
    done: false,
    chatId: null,
    msgId: null,
  });
  const abortRef = useRef(null);

  const activeTheme = UI_THEMES[accentKey] || UI_THEMES.obsidian;
  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) || null,
    [chats, activeChatId]
  );
  const messages = activeChat ? activeChat.messages : [];
  const isBusy = isThinking || Boolean(streamingMsgId);
  const isOrbActive = isTyping || isBusy;

  useEffect(() => {
    persistDark(isDark);
  }, [isDark]);

  useEffect(() => {
    persistAccent(accentKey);
  }, [accentKey]);

  useEffect(() => {
    if (streamingMsgId) return;
    persistChats(chats);
  }, [chats, streamingMsgId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, streamingMsgId]);

  // First-load welcome splash timer
  useEffect(() => {
    if (welcomePhase === "showing") {
      const t = setTimeout(() => setWelcomePhase("exiting"), 1450);
      return () => clearTimeout(t);
    }
    if (welcomePhase === "exiting") {
      const t = setTimeout(() => setWelcomePhase("done"), 360);
      return () => clearTimeout(t);
    }
  }, [welcomePhase]);

  const dismissWelcome = () => {
    if (welcomePhase === "showing") setWelcomePhase("exiting");
  };

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    const { chatId, msgId } = streamBufferRef.current;
    if (chatId && msgId) {
      setChats((prev) =>
        prev.map((c) =>
          c.id === chatId
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === msgId ? { ...m, complete: true } : m
                ),
              }
            : c
        )
      );
    }
    streamBufferRef.current = {
      target: "",
      cursor: 0,
      done: false,
      chatId: null,
      msgId: null,
    };
    setIsThinking(false);
    setStreamingMsgId(null);
  }, []);

  const handleNewSession = useCallback(() => {
    stopGeneration();
    setActiveChatId(null);
    setInput("");
    setAttachedFile(null);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setHistoryOpen(false);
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

  const startWordPacer = useCallback((targetChatId, aiMsgId) => {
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

    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    streamTimerRef.current = setInterval(() => {
      const buf = streamBufferRef.current;
      const target = buf.target;

      if (buf.cursor < target.length) {
        const remaining = target.length - buf.cursor;
        const baseStep = remaining > 500 ? 9 : remaining > 220 ? 5 : 3;
        let next = Math.min(target.length, buf.cursor + baseStep);
        while (
          next < target.length &&
          next - buf.cursor < baseStep + 4 &&
          !/\s/.test(target[next - 1])
        ) {
          next++;
        }

        buf.cursor = next;
        const slice = target.slice(0, next);
        const isFinished = buf.done && next >= target.length;

        setChats((prev) =>
          prev.map((c) =>
            c.id === targetChatId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId
                      ? { ...m, text: slice, complete: isFinished }
                      : m
                  ),
                }
              : c
          )
        );

        if (isFinished) {
          clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
          buf.msgId = null;
          setStreamingMsgId(null);
        }
        return;
      }

      if (buf.done) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setChats((prev) =>
          prev.map((c) =>
            c.id === targetChatId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === aiMsgId ? { ...m, complete: true } : m
                  ),
                }
              : c
          )
        );
        buf.msgId = null;
        setStreamingMsgId(null);
      }
    }, 28);
  }, []);

  const runPrompt = async (
    promptText,
    overrideHistory = null,
    existingId = null
  ) => {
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
    streamBufferRef.current = {
      target: "",
      cursor: 0,
      done: false,
      chatId: targetChatId,
      msgId: null,
    };

    const ensureStreamStarted = () => {
      if (!streamBufferRef.current.msgId) {
        const aiMsgId = `msg_${Date.now()}_ai`;
        streamBufferRef.current.msgId = aiMsgId;
        startWordPacer(targetChatId, aiMsgId);
      }
    };

    try {
      const liveReply = await streamGeminiReply(
        conversation,
        (delta) => {
          if (controller.signal.aborted || !delta) return;
          streamBufferRef.current.target += delta;
          ensureStreamStarted();
        },
        controller.signal
      );
      if (controller.signal.aborted) return;

      if (!liveReply) {
        streamBufferRef.current.target = buildMockReply(trimmed);
        ensureStreamStarted();
      }
      streamBufferRef.current.done = true;
    } catch (err) {
      if (err?.name === "UserAbortError") return;
      if (streamBufferRef.current.msgId) {
        streamBufferRef.current.done = true;
      } else {
        const fallback = `${buildMockReply(trimmed)}\n\n> **Fallback Active:** ${
          err?.message || "Switched to local synthesis."
        }`;
        streamBufferRef.current.target = fallback;
        ensureStreamStarted();
        streamBufferRef.current.done = true;
      }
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
      prev.map((c) =>
        c.id === activeChatId ? { ...c, messages: trimmedMsgs } : c
      )
    );
    runPrompt(lastUser.text, trimmedMsgs, activeChatId);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;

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

  const handleDeleteChat = (chatId) => {
    if (activeChatId === chatId) {
      stopGeneration();
      setActiveChatId(null);
    }
    setChats((prev) => prev.filter((c) => c.id !== chatId));
  };

  const handleRenameChat = (chatId, newTitle) => {
    const trimmed = newTitle.trim().replace(/\s+/g, " ");
    if (!trimmed) return;
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title: trimmed } : c))
    );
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

  return (
    <div
      className={`relative flex h-screen w-screen overflow-hidden font-sans transition-colors duration-500 ${
        isDark ? "bg-[#09090B] text-zinc-100" : "bg-[#F4F5F8] text-slate-900"
      }`}
    >
      <GlassBackground
        theme={activeTheme}
        isDark={isDark}
        isActive={isOrbActive}
        isLive={messages.length === 0}
      />

      {welcomePhase !== "done" ? (
        <WelcomeSplash
          phase={welcomePhase}
          onDismiss={dismissWelcome}
          theme={activeTheme}
          isDark={isDark}
        />
      ) : (
        <>
          <SidebarRail
            isDark={isDark}
            setIsDark={setIsDark}
            accentKey={accentKey}
            setAccentKey={setAccentKey}
            activeTheme={activeTheme}
            chats={chats}
            activeChatId={activeChatId}
            onSelectChat={(id) => {
              stopGeneration();
              setActiveChatId(id);
              if (window.innerWidth < 1024) setHistoryOpen(false);
            }}
            onNewSession={handleNewSession}
            onDeleteChat={handleDeleteChat}
            onRenameChat={handleRenameChat}
            historyOpen={historyOpen}
            setHistoryOpen={setHistoryOpen}
            isBusy={isBusy}
          />

          <main
            className={`relative z-10 flex min-w-0 flex-1 flex-col ${
              messages.length > 0 ? "overflow-y-auto" : "overflow-hidden"
            }`}
          >
            <div className="mx-auto flex min-h-full w-full max-w-4xl flex-1 flex-col px-4 sm:px-8">
              {messages.length === 0 ? (
                /* LIX-Inspired Centered Hero + 3D Glass Composer + Glass Suggestion Cards */
                <section className="flex flex-1 flex-col items-center justify-center overflow-x-visible overflow-y-auto py-4 text-center">
                  <div
                    className="animate-pop-spring"
                    style={{ animationDelay: "30ms" }}
                  >
                    <PodBot3D
                      size="lg"
                      isActive={isOrbActive}
                      isTyping={isTyping}
                      typingTick={input.length}
                      theme={activeTheme}
                      isDark={isDark}
                    />
                  </div>

                  <p
                    className={`animate-pop-spring mt-2 text-sm font-medium ${
                      isDark ? "text-zinc-400" : "text-slate-500"
                    }`}
                    style={{ animationDelay: "70ms" }}
                  >
                    Hi there
                  </p>

                  <h1 className="mt-1 mb-3.5 flex flex-wrap items-baseline justify-center gap-x-2 text-2xl font-extrabold tracking-tight sm:gap-x-2.5 sm:text-4xl">
                    {["How", "can", "I", "help", "today?"].map((word, idx) => (
                      <span
                        key={word}
                        className={`hero-word-spring inline-block bg-gradient-to-r bg-clip-text pb-1.5 leading-[1.22] text-transparent ${
                          isDark
                            ? activeTheme.headingGradient
                            : activeTheme.headingGradientLight
                        }`}
                        style={{ animationDelay: `${110 + idx * 65}ms` }}
                      >
                        {word}
                      </span>
                    ))}
                  </h1>

                  {/* Centered 3D Glass Composer (LIX layout) */}
                  <ComposerDock
                    centered
                    input={input}
                    onInputChange={handleInputChange}
                    onSend={() => runPrompt(input)}
                    onStop={stopGeneration}
                    isBusy={isBusy}
                    isTyping={isTyping}
                    isDark={isDark}
                    activeTheme={activeTheme}
                    attachedFile={attachedFile}
                    onFileAttach={handleFileAttach}
                    onClearFile={() => setAttachedFile(null)}
                    inputRef={inputRef}
                  />

                  {/* Iridescent 3D Glass Suggestion Cards */}
                  <div className="mt-4 grid w-full max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                    {SUGGESTIONS.map((item, idx) => (
                      <AnimatedButton
                        key={item.id}
                        icon={item.icon}
                        iconSize={16}
                        iconClassName={
                          isDark
                            ? activeTheme.iconTextDark
                            : activeTheme.iconTextLight
                        }
                        onClick={() => runPrompt(item.prompt)}
                        style={{ animationDelay: `${210 + idx * 55}ms` }}
                        className={`spring-bounce animate-pop-spring group flex flex-col items-start gap-1.5 rounded-2xl border p-3 text-left backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:scale-[1.03] active:scale-[0.96] ${
                          isDark
                            ? "glass-3d-dark border-white/12 text-zinc-100 hover:border-white/30"
                            : "glass-3d-light border-slate-300/80 text-slate-900 hover:border-slate-400"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-xs font-semibold sm:text-[13px]">
                            {item.title}
                          </span>
                          <ArrowRightIcon
                            size={13}
                            className={`spring-bounce -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-80 ${
                              isDark
                                ? activeTheme.iconTextDark
                                : activeTheme.iconTextLight
                            }`}
                          />
                        </div>
                        <p
                          className={`hidden text-[11px] leading-snug sm:block ${
                            isDark ? "text-zinc-300/85" : "text-slate-600"
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </AnimatedButton>
                    ))}
                  </div>
                </section>
              ) : (
                <MessageList
                  messages={messages}
                  activeTheme={activeTheme}
                  isDark={isDark}
                  streamingMsgId={streamingMsgId}
                  copiedId={copiedId}
                  onCopy={handleCopyMessage}
                  onFeedback={handleFeedback}
                  onRetryLast={handleRetryLast}
                  isBusy={isBusy}
                  isThinking={isThinking}
                  chatEndRef={chatEndRef}
                />
              )}
            </div>
          </main>

          {/* Bottom Docked Composer when Chat is Active */}
          {messages.length > 0 && (
            <div
              className={`spring-bounce pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pt-10 pb-4 transition-[padding] duration-500 sm:px-8 ${
                historyOpen ? "lg:pl-[19.5rem]" : "lg:pl-[5.75rem]"
              }`}
              style={{
                background: isDark
                  ? "linear-gradient(to top, rgba(9,9,11,0.92) 38%, rgba(9,9,11,0.52) 76%, transparent 100%)"
                  : "linear-gradient(to top, rgba(244,245,248,0.92) 38%, rgba(244,245,248,0.52) 76%, transparent 100%)",
              }}
            >
              <ComposerDock
                centered={false}
                input={input}
                onInputChange={handleInputChange}
                onSend={() => runPrompt(input)}
                onStop={stopGeneration}
                isBusy={isBusy}
                isTyping={isTyping}
                isDark={isDark}
                activeTheme={activeTheme}
                attachedFile={attachedFile}
                onFileAttach={handleFileAttach}
                onClearFile={() => setAttachedFile(null)}
                inputRef={inputRef}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
