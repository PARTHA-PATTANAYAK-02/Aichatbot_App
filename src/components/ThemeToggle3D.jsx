/**
 * 3D Tactile Neon-Rim Sun & Moon Theme Switch inspired by the reference toggle.
 * Slides smoothly with .spring-bounce physics between Amber Sun (Light) and Sapphire Moon (Dark).
 */
export default function ThemeToggle3D({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="spring-bounce group relative flex h-12 w-full items-center justify-between rounded-full p-[2px] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
      style={{
        background:
          "linear-gradient(90deg, rgba(251, 146, 60, 0.9) 0%, rgba(148, 163, 184, 0.25) 50%, rgba(56, 189, 248, 0.95) 100%)",
        boxShadow: isDark
          ? "0 10px 26px -8px rgba(0, 0, 0, 0.85), 0 0 18px -4px rgba(56, 189, 248, 0.45)"
          : "0 10px 24px -8px rgba(15, 23, 42, 0.28), 0 0 18px -4px rgba(251, 146, 60, 0.45)",
      }}
    >
      {/* Inner Recessed 3D Track */}
      <span
        className="relative flex h-full w-full items-center justify-between rounded-full px-3.5"
        style={{
          background:
            "linear-gradient(180deg, #16181f 0%, #232631 55%, #191c24 100%)",
          boxShadow:
            "inset 0 3px 8px rgba(0, 0, 0, 0.85), inset 0 -1px 2px rgba(255, 255, 255, 0.12)",
        }}
      >
        {/* Left Sun Glyph */}
        <span
          className={`spring-bounce relative z-10 flex items-center justify-center transition-all duration-400 ${
            isDark ? "scale-95 opacity-80" : "scale-110 opacity-0"
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              filter: "drop-shadow(0 0 6px rgba(251, 191, 36, 0.95))",
            }}
          >
            <circle cx="12" cy="12" r="4.5" fill="#FBBF24" />
            <g stroke="#FCD34D" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="2.5" x2="12" y2="5" />
              <line x1="12" y1="19" x2="12" y2="21.5" />
              <line x1="2.5" y1="12" x2="5" y2="12" />
              <line x1="19" y1="12" x2="21.5" y2="12" />
              <line x1="5.3" y1="5.3" x2="7.1" y2="7.1" />
              <line x1="16.9" y1="16.9" x2="18.7" y2="18.7" />
              <line x1="18.7" y1="5.3" x2="16.9" y2="7.1" />
              <line x1="7.1" y1="16.9" x2="5.3" y2="18.7" />
            </g>
          </svg>
        </span>

        {/* Mode Label in Center */}
        <span className="pointer-events-none relative z-10 text-[11px] font-bold tracking-wider text-zinc-300/90 uppercase">
          {isDark ? "Dark" : "Light"}
        </span>

        {/* Right Moon Glyph (visible when on Light mode) */}
        <span
          className={`spring-bounce relative z-10 flex items-center justify-center transition-all duration-400 ${
            isDark ? "scale-110 opacity-0" : "scale-95 opacity-80"
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              filter: "drop-shadow(0 0 6px rgba(96, 165, 250, 0.9))",
            }}
          >
            <path
              d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
              fill="#93C5FD"
            />
          </svg>
        </span>

        {/* Sliding 3D Circular Dial Knob */}
        <span
          className="spring-bounce absolute top-1 z-20 flex h-9 w-9 items-center justify-center rounded-full border transition-[left,border-color,box-shadow] duration-500"
          style={{
            left: isDark ? "calc(100% - 40px)" : "4px",
            background: isDark
              ? "radial-gradient(circle at 35% 30%, #1e3a8a 0%, #0f172a 75%, #070b14 100%)"
              : "radial-gradient(circle at 35% 30%, #78350f 0%, #271b10 75%, #120d08 100%)",
            borderColor: isDark ? "#38bdf8" : "#fb923c",
            boxShadow: isDark
              ? "0 4px 12px rgba(0,0,0,0.75), 0 0 14px rgba(56,189,248,0.65), inset 0 1px 2px rgba(255,255,255,0.35)"
              : "0 4px 12px rgba(0,0,0,0.75), 0 0 14px rgba(251,146,60,0.65), inset 0 1px 2px rgba(255,255,255,0.35)",
          }}
        >
          {isDark ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                filter: "drop-shadow(0 0 6px rgba(191, 219, 254, 0.95))",
              }}
            >
              <path
                d="M19.8 14.2A7.8 7.8 0 0 1 9.8 4.2a7.8 7.8 0 1 0 10 10Z"
                fill="#E0F2FE"
              />
              <circle cx="16.5" cy="7.5" r="1" fill="#BAE6FD" />
              <circle cx="19" cy="10.5" r="0.7" fill="#BAE6FD" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                filter: "drop-shadow(0 0 7px rgba(251, 191, 36, 0.95))",
              }}
            >
              <circle cx="12" cy="12" r="4.6" fill="#FDE047" />
              <g stroke="#FBBF24" strokeWidth="2" strokeLinecap="round">
                <line x1="12" y1="2.5" x2="12" y2="5" />
                <line x1="12" y1="19" x2="12" y2="21.5" />
                <line x1="2.5" y1="12" x2="5" y2="12" />
                <line x1="19" y1="12" x2="21.5" y2="12" />
                <line x1="5.3" y1="5.3" x2="7.1" y2="7.1" />
                <line x1="16.9" y1="16.9" x2="18.7" y2="18.7" />
                <line x1="18.7" y1="5.3" x2="16.9" y2="7.1" />
                <line x1="7.1" y1="16.9" x2="5.3" y2="18.7" />
              </g>
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}
