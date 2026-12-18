import { useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  ChevronUpIcon,
  CommandIcon,
  GithubIcon,
  GlobeIcon,
  HistoryIcon,
  MenuIcon,
  MessageSquareIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  TwitterIcon,
  UserRoundIcon,
  XIcon,
} from "@animateicons/react/lucide";
import { UI_THEMES } from "../constants/themes";
import { MAX_CHATS } from "../utils/storage";
import { AnimatedAnchor, AnimatedButton, NoviLogo } from "./AnimatedPrimitives";
import ThemeToggle3D from "./ThemeToggle3D";

export default function SidebarRail({
  isDark,
  setIsDark,
  accentKey,
  setAccentKey,
  activeTheme,
  chats,
  activeChatId,
  onSelectChat,
  onNewSession,
  onDeleteChat,
  onRenameChat,
  historyOpen,
  setHistoryOpen,
  isBusy,
}) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [confirmDeleteChat, setConfirmDeleteChat] = useState(null);
  const [editingChatId, setEditingChatId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const popoverRef = useRef(null);
  const renameInputRef = useRef(null);

  const startRename = (chat) => {
    setEditingChatId(chat.id);
    setEditingTitle(chat.title);
    setTimeout(() => {
      renameInputRef.current?.focus();
      renameInputRef.current?.select();
    }, 10);
  };

  const commitRename = () => {
    if (editingChatId && editingTitle.trim()) {
      onRenameChat?.(editingChatId, editingTitle);
    }
    setEditingChatId(null);
    setEditingTitle("");
  };

  const cancelRename = () => {
    setEditingChatId(null);
    setEditingTitle("");
  };

  useEffect(() => {
    if (!popoverOpen) return;
    const onPointerDown = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [popoverOpen]);

  return (
    <>
      {/* Mobile Floating Menu Re-Open Button */}
      <div
        className={`spring-bounce fixed top-4 left-4 z-30 transition-[transform,opacity] duration-300 lg:hidden ${
          historyOpen
            ? "pointer-events-none scale-75 opacity-0"
            : "animate-pop-spring scale-100 opacity-100"
        }`}
      >
        <AnimatedButton
          icon={MenuIcon}
          iconSize={19}
          onClick={() => setHistoryOpen(true)}
          className={`spring-bounce inline-flex h-10 w-10 items-center justify-center rounded-2xl border backdrop-blur-md transition-transform duration-300 hover:scale-110 active:scale-95 ${
            isDark
              ? "glass-3d-dark border-white/15 text-zinc-100"
              : "glass-3d-light border-slate-300/80 text-slate-900"
          }`}
          aria-label="Open menu"
        />
      </div>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 z-30 bg-black/55 transition-opacity duration-300 lg:hidden ${
          historyOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setHistoryOpen(false)}
      />

      {/* Unified Floating 3D Glass Sidebar (expands & collapses smoothly on desktop; slides on mobile) */}
      <aside
        aria-label="Navigation Sidebar"
        onClick={() => {
          if (
            !historyOpen &&
            typeof window !== "undefined" &&
            window.innerWidth >= 1024
          ) {
            setHistoryOpen(true);
          }
        }}
        className={`spring-width fixed inset-y-3 left-3 z-40 flex w-72 flex-col justify-between overflow-visible rounded-3xl border py-3.5 backdrop-blur-md transition-[width,transform,opacity] duration-500 lg:relative lg:inset-auto lg:my-3 lg:ml-3 lg:min-w-[66px] lg:shrink-0 lg:backdrop-blur-xl ${
          historyOpen
            ? "translate-x-0 opacity-100 lg:w-72"
            : "pointer-events-none -translate-x-[115%] opacity-0 lg:pointer-events-auto lg:w-[70px] lg:translate-x-0 lg:opacity-100 lg:cursor-pointer"
        } ${
          isDark
            ? "glass-3d-dark border-white/15 text-zinc-100"
            : "glass-3d-light border-slate-300/85 text-slate-900"
        }`}
      >
        {/* Top Section: Brand + Expand/Collapse + New Session */}
        <div className="flex flex-col gap-3 px-3 py-0.5">
          {/* Header Row */}
          <div
            className={`flex items-center ${
              historyOpen
                ? "justify-between gap-2"
                : "flex-col justify-center gap-2.5"
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNewSession();
              }}
              disabled={isBusy}
              title="Novi. AI Studio — New Session (⌘K)"
              className="spring-bounce flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.03] active:scale-95 disabled:opacity-60"
            >
              <NoviLogo size={36} isDark={isDark} />
              {historyOpen && (
                <div className="animate-fade-up min-w-0 text-left">
                  <div
                    className={`text-[15px] font-bold tracking-tight ${
                      isDark ? "text-zinc-100" : "text-slate-900"
                    }`}
                  >
                    Novi.
                  </div>
                  <div
                    className={`text-[9px] font-semibold tracking-[0.2em] uppercase ${
                      isDark ? "text-zinc-400" : "text-slate-500"
                    }`}
                  >
                    AI Studio
                  </div>
                </div>
              )}
            </button>

            {/* Desktop Expand / Collapse Width Toggle */}
            <AnimatedButton
              icon={historyOpen ? PanelLeftCloseIcon : PanelLeftOpenIcon}
              iconSize={16}
              onClick={(e) => {
                e.stopPropagation();
                setPopoverOpen(false);
                cancelRename();
                setHistoryOpen((o) => !o);
              }}
              className={`spring-bounce hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 hover:scale-110 active:scale-90 lg:inline-flex ${
                isDark
                  ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                  : "border-slate-300/75 bg-white/70 text-slate-700 hover:border-slate-400 hover:bg-white"
              }`}
              aria-label={historyOpen ? "Collapse sidebar" : "Expand sidebar"}
              title={historyOpen ? "Collapse sidebar" : "Expand sidebar"}
            />

            {/* Mobile Close Button */}
            <AnimatedButton
              icon={XIcon}
              iconSize={16}
              onClick={() => {
                setPopoverOpen(false);
                setHistoryOpen(false);
              }}
              className={`spring-bounce inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 hover:scale-110 active:scale-90 lg:hidden ${
                isDark
                  ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10"
                  : "border-slate-300/75 bg-white/70 text-slate-700 hover:bg-white"
              }`}
              aria-label="Close sidebar"
            />
          </div>

          {/* New Session Action */}
          <AnimatedButton
            icon={PlusIcon}
            iconSize={16}
            onClick={(e) => {
              e.stopPropagation();
              onNewSession();
              if (window.innerWidth < 1024) setHistoryOpen(false);
            }}
            disabled={isBusy}
            title="New Session (⌘K)"
            className={`spring-bounce group flex items-center rounded-2xl border transition-transform duration-300 hover:scale-[1.03] active:scale-95 disabled:opacity-50 ${
              historyOpen
                ? "w-full justify-between px-3.5 py-2.5"
                : "mx-auto h-10 w-10 justify-center"
            } ${
              isDark
                ? "border-white/12 bg-white/[0.05] text-zinc-100 hover:border-white/25 hover:bg-white/10"
                : "border-slate-300/80 bg-white/80 text-slate-900 hover:border-slate-400 hover:bg-white"
            }`}
            aria-label="New Session"
          >
            {historyOpen && (
              <>
                <span className="ml-2 flex-1 text-left text-xs font-semibold">
                  New Session
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 rounded-lg border px-1.5 py-0.5 text-[10px] font-medium ${
                    isDark
                      ? "border-white/12 bg-white/[0.05] text-zinc-400"
                      : "border-slate-300 bg-slate-100 text-slate-600"
                  }`}
                >
                  <CommandIcon size={10} />K
                </span>
              </>
            )}
          </AnimatedButton>
        </div>

        {/* Middle Section: Recent History */}
        <div className="my-2.5 flex min-h-0 flex-1 flex-col">
          {historyOpen ? (
            <>
              <div className="mb-1.5 flex items-center justify-between px-4">
                <span
                  className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Recent
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isDark
                      ? "bg-white/[0.06] text-zinc-400"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {chats.length}/{MAX_CHATS}
                </span>
              </div>

              <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-1">
                {chats.length === 0 ? (
                  <div
                    className={`rounded-2xl border border-dashed px-3 py-5 text-center text-xs ${
                      isDark
                        ? "border-white/10 text-zinc-500"
                        : "border-slate-300 text-slate-500"
                    }`}
                  >
                    No recent sessions yet.
                  </div>
                ) : (
                  chats.map((chat) => {
                    const isActive = chat.id === activeChatId;
                    const isEditing = editingChatId === chat.id;
                    return (
                      <div
                        key={chat.id}
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isEditing) onSelectChat(chat.id);
                        }}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          startRename(chat);
                        }}
                        onKeyDown={(e) => {
                          if (isEditing) return;
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onSelectChat(chat.id);
                          }
                        }}
                        className={`spring-bounce group relative flex cursor-pointer items-center gap-1.5 rounded-2xl border px-2.5 py-2 transition duration-300 hover:scale-[1.02] ${
                          isActive
                            ? isDark
                              ? "border-white/25 bg-white/[0.09] text-white shadow-sm"
                              : "border-slate-300 bg-white text-slate-900 shadow-sm"
                            : isDark
                              ? "border-transparent text-zinc-300 hover:border-white/10 hover:bg-white/[0.04]"
                              : "border-transparent text-slate-700 hover:border-slate-300/70 hover:bg-white/70"
                        }`}
                        style={
                          isActive
                            ? {
                                boxShadow: `0 0 18px -10px ${activeTheme.beamColor1}`,
                              }
                            : undefined
                        }
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2 text-left">
                          <MessageSquareIcon
                            size={14}
                            className={`shrink-0 ${
                              isActive
                                ? isDark
                                  ? activeTheme.iconTextDark
                                  : activeTheme.iconTextLight
                                : isDark
                                  ? "text-zinc-500"
                                  : "text-slate-400"
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            {isEditing ? (
                              <input
                                ref={renameInputRef}
                                type="text"
                                value={editingTitle}
                                maxLength={60}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => setEditingTitle(e.target.value)}
                                onBlur={commitRename}
                                onKeyDown={(e) => {
                                  e.stopPropagation();
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    commitRename();
                                  } else if (e.key === "Escape") {
                                    e.preventDefault();
                                    cancelRename();
                                  }
                                }}
                                aria-label="Rename chat title"
                                className={`w-full rounded-lg border px-1.5 py-0.5 text-xs font-medium outline-none ${
                                  isDark
                                    ? "border-sky-400/50 bg-zinc-900/90 text-white"
                                    : "border-indigo-400 bg-white text-slate-900"
                                }`}
                              />
                            ) : (
                              <p className="truncate text-xs font-medium">
                                {chat.title}
                              </p>
                            )}
                          </div>
                        </div>

                        {isEditing ? (
                          <div className="flex shrink-0 items-center gap-0.5">
                            <AnimatedButton
                              icon={CheckIcon}
                              iconSize={13}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={(e) => {
                                e.stopPropagation();
                                commitRename();
                              }}
                              className={`spring-bounce inline-flex h-6 w-6 items-center justify-center rounded-lg transition duration-200 hover:scale-110 active:scale-90 ${
                                isDark
                                  ? "text-emerald-400 hover:bg-emerald-500/15"
                                  : "text-emerald-600 hover:bg-emerald-500/10"
                              }`}
                              aria-label="Save chat name"
                            />
                            <AnimatedButton
                              icon={XIcon}
                              iconSize={13}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={(e) => {
                                e.stopPropagation();
                                cancelRename();
                              }}
                              className={`spring-bounce inline-flex h-6 w-6 items-center justify-center rounded-lg transition duration-200 hover:scale-110 active:scale-90 ${
                                isDark
                                  ? "text-zinc-400 hover:bg-white/10 hover:text-white"
                                  : "text-slate-500 hover:bg-slate-200/70 hover:text-slate-900"
                              }`}
                              aria-label="Cancel rename"
                            />
                          </div>
                        ) : (
                          <div className="flex shrink-0 items-center gap-0.5 opacity-75 transition duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                            <AnimatedButton
                              icon={PencilIcon}
                              iconSize={12}
                              onClick={(e) => {
                                e.stopPropagation();
                                startRename(chat);
                              }}
                              className={`spring-bounce inline-flex h-6 w-6 items-center justify-center rounded-lg transition duration-200 hover:scale-110 active:scale-90 ${
                                isDark
                                  ? "text-zinc-400 hover:bg-white/10 hover:text-white"
                                  : "text-slate-500 hover:bg-slate-200/70 hover:text-slate-900"
                              }`}
                              aria-label={`Rename ${chat.title}`}
                              title="Rename chat"
                            />
                            <AnimatedButton
                              icon={Trash2Icon}
                              iconSize={12}
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteChat({
                                  id: chat.id,
                                  title: chat.title,
                                });
                              }}
                              className={`spring-bounce inline-flex h-6 w-6 items-center justify-center rounded-lg transition duration-200 hover:scale-110 active:scale-90 ${
                                isDark
                                  ? "text-zinc-400 hover:bg-rose-500/15 hover:text-rose-400"
                                  : "text-slate-500 hover:bg-rose-500/10 hover:text-rose-600"
                              }`}
                              aria-label={`Delete ${chat.title}`}
                              title="Delete chat"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 px-3 pt-1">
              <AnimatedButton
                icon={HistoryIcon}
                iconSize={17}
                onClick={(e) => {
                  e.stopPropagation();
                  setHistoryOpen(true);
                }}
                title="Expand History"
                aria-label="Expand History"
                className={`spring-bounce relative inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition-transform duration-300 hover:scale-110 active:scale-95 ${
                  isDark
                    ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                    : "border-slate-300/75 bg-white/70 text-slate-700 hover:border-slate-400 hover:bg-white"
                }`}
              >
                {chats.length > 0 && (
                  <span
                    className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full"
                    style={{ background: activeTheme.beamColor1 }}
                  />
                )}
              </AnimatedButton>
            </div>
          )}
        </div>

        {/* Bottom Section: ONLY Profile Trigger (Theme/Accent/Social inside Profile Popover) */}
        <div
          ref={popoverRef}
          onClick={(e) => e.stopPropagation()}
          className="relative px-3"
        >
          {popoverOpen && (
            <div
              className={`animate-pop-spring absolute z-50 w-60 rounded-2xl border p-3.5 shadow-2xl backdrop-blur-xl ${
                historyOpen
                  ? "bottom-full left-3 right-3 mb-2.5 w-auto"
                  : "bottom-0 left-[calc(100%+12px)]"
              } ${
                isDark
                  ? "glass-3d-dark border-white/15 text-zinc-100"
                  : "glass-3d-light border-slate-300/85 text-slate-900"
              }`}
            >
              {/* Appearance: 3D Neon-Rim Sun & Moon Switch */}
              <div className="mb-3.5">
                <p
                  className={`mb-2 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Appearance
                </p>
                <ThemeToggle3D
                  isDark={isDark}
                  onToggle={() => setIsDark((d) => !d)}
                />
              </div>

              {/* Accent Presets */}
              <div className="mb-3.5">
                <p
                  className={`mb-2 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Accent Aura
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {Object.values(UI_THEMES).map((theme) => {
                    const selected = theme.id === accentKey;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setAccentKey(theme.id)}
                        title={theme.name}
                        aria-label={`Select ${theme.name} theme`}
                        className={`spring-bounce flex h-9 items-center justify-center rounded-xl border transition duration-300 hover:scale-110 active:scale-95 ${
                          selected
                            ? isDark
                              ? "border-white/60 bg-white/15"
                              : "border-slate-500 bg-white shadow-xs"
                            : isDark
                              ? "border-white/10 bg-white/[0.03] hover:border-white/25"
                              : "border-slate-300/70 bg-white/60 hover:border-slate-400"
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full shadow-inner"
                          style={{
                            background: theme.dotStyle || theme.buttonGradient,
                            boxShadow: selected
                              ? `0 0 12px ${theme.beamColor1}`
                              : undefined,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Social Links */}
              <div
                className={`flex items-center justify-between border-t pt-2.5 ${
                  isDark ? "border-white/10" : "border-slate-300/70"
                }`}
              >
                <span
                  className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Connect
                </span>
                <div className="flex items-center gap-1.5">
                  <AnimatedAnchor
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    icon={GithubIcon}
                    iconSize={14}
                    aria-label="GitHub"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 hover:scale-110 active:scale-95 ${
                      isDark
                        ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white"
                        : "border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white"
                    }`}
                  />
                  <AnimatedAnchor
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    icon={TwitterIcon}
                    iconSize={14}
                    aria-label="X / Twitter"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 hover:scale-110 active:scale-95 ${
                      isDark
                        ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white"
                        : "border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white"
                    }`}
                  />
                  <AnimatedAnchor
                    href="https://novi.ai"
                    target="_blank"
                    rel="noreferrer"
                    icon={GlobeIcon}
                    iconSize={14}
                    aria-label="Website"
                    className={`spring-bounce inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 hover:scale-110 active:scale-95 ${
                      isDark
                        ? "border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white"
                        : "border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white"
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Profile Button (Only Footer Element — sleek compact pill when expanded) */}
          <AnimatedButton
            icon={UserRoundIcon}
            iconSize={16}
            onClick={() => setPopoverOpen((v) => !v)}
            title="Profile & Appearance"
            aria-label="Profile"
            aria-expanded={popoverOpen}
            className={`spring-bounce flex items-center rounded-2xl border transition duration-300 hover:scale-[1.04] active:scale-95 ${
              historyOpen
                ? "mx-auto w-fit min-w-[146px] justify-between gap-3 px-4 py-2"
                : "mx-auto h-10 w-10 justify-center"
            } ${
              isDark
                ? "border-white/12 bg-white/[0.05] text-zinc-100 hover:border-white/25 hover:bg-white/10"
                : "border-slate-300/80 bg-white/80 text-slate-900 hover:border-slate-400 hover:bg-white"
            }`}
          >
            {historyOpen && (
              <>
                <span className="flex-1 text-left text-xs font-semibold">
                  Profile
                </span>
                <ChevronUpIcon
                  size={14}
                  className={`spring-bounce transition-transform duration-300 ${
                    popoverOpen ? "rotate-180" : "rotate-0"
                  } ${isDark ? "text-zinc-400" : "text-slate-500"}`}
                />
              </>
            )}
          </AnimatedButton>
        </div>
      </aside>

      {/* Delete Confirmation 3D Glass Dialog */}
      {confirmDeleteChat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-xs"
          onClick={() => setConfirmDeleteChat(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-spring w-full max-w-sm rounded-3xl border p-5 shadow-2xl backdrop-blur-xl ${
              isDark
                ? "glass-3d-dark border-white/18 text-zinc-100"
                : "glass-3d-light border-slate-300/90 text-slate-900"
            }`}
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-rose-400/35 bg-rose-500/15 text-rose-400">
                <Trash2Icon size={18} />
              </div>
              <div>
                <h2
                  id="delete-dialog-title"
                  className="text-sm font-bold tracking-tight"
                >
                  Delete conversation?
                </h2>
                <p
                  className={`text-xs ${
                    isDark ? "text-zinc-400" : "text-slate-500"
                  }`}
                >
                  Do you want to permanently delete this chat?
                </p>
              </div>
            </div>

            <div
              className={`mb-4 truncate rounded-xl border px-3 py-2 text-xs font-medium ${
                isDark
                  ? "border-white/10 bg-white/[0.04] text-zinc-300"
                  : "border-slate-200 bg-white/70 text-slate-700"
              }`}
            >
              “{confirmDeleteChat.title}”
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteChat(null)}
                className={`spring-bounce rounded-xl border px-4 py-2 text-xs font-semibold transition duration-200 hover:scale-105 active:scale-95 ${
                  isDark
                    ? "border-white/12 bg-white/[0.05] text-zinc-200 hover:bg-white/10"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteChat(confirmDeleteChat.id);
                  setConfirmDeleteChat(null);
                }}
                className="spring-bounce rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(244,63,94,0.75)] transition duration-200 hover:scale-105 hover:bg-rose-600 active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
