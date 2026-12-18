import { UI_THEMES } from "../constants/themes";

export const MAX_CHATS = 12;

const STORAGE_CHATS_KEY = "novi_studio_chats_v1";
const STORAGE_DARK_KEY = "novi_studio_dark_v1";
const STORAGE_ACCENT_KEY = "novi_studio_accent_v1";

export function loadSavedChats() {
  try {
    const raw = localStorage.getItem(STORAGE_CHATS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((c) => c && c.id && Array.isArray(c.messages) && c.messages.length > 0)
      .slice(0, MAX_CHATS)
      .map((c) => ({
        id: String(c.id),
        title: typeof c.title === "string" && c.title.trim() ? c.title : "Untitled Session",
        messages: c.messages
          .filter((m) => m && typeof m === "object")
          .map((m, idx) => ({
            id: m.id || `${c.id}_m_${idx}`,
            role: m.role === "user" ? "user" : "assistant",
            text:
              typeof m.text === "string"
                ? m.text
                : typeof m.content === "string"
                  ? m.content
                  : "",
            timestamp: typeof m.timestamp === "number" ? m.timestamp : Date.now(),
            feedback: m.feedback ?? null,
            complete: m.complete !== false,
          })),
      }))
      .filter((c) => c.messages.length > 0);
  } catch {
    return [];
  }
}

export function persistChats(chats) {
  try {
    localStorage.setItem(
      STORAGE_CHATS_KEY,
      JSON.stringify(chats.slice(0, MAX_CHATS))
    );
  } catch {
    // Ignore storage quota failures
  }
}

export function loadSavedDark() {
  try {
    const raw = localStorage.getItem(STORAGE_DARK_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

export function persistDark(isDark) {
  try {
    localStorage.setItem(STORAGE_DARK_KEY, String(isDark));
  } catch {
    // Ignore storage failures
  }
}

export function loadSavedAccent() {
  try {
    const raw = localStorage.getItem(STORAGE_ACCENT_KEY);
    return raw && UI_THEMES[raw] ? raw : "obsidian";
  } catch {
    return "obsidian";
  }
}

export function persistAccent(accentKey) {
  try {
    localStorage.setItem(STORAGE_ACCENT_KEY, accentKey);
  } catch {
    // Ignore storage failures
  }
}

export function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}
