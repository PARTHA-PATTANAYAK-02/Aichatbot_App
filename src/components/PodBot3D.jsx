import { useEffect, useRef, useState } from "react";

/**
 * 3D Obsidian Smoked-Glass Pod Bot with circular glowing dot-matrix LED face,
 * circular eyes, hover wink, 3D mouse rotation, and live typing reactions.
 */
export default function PodBot3D({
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

  useEffect(() => {
    if (isSmall || !faceRef.current) return;
    if (isTyping) {
      const jitterX = typingTick % 2 === 0 ? -2 : 2;
      faceRef.current.style.transform = `translate3d(${jitterX}px, 5px, 20px)`;
    }
  }, [isSmall, isTyping, typingTick]);

  const showWink =
    isHovered || (isTyping && typingTick > 0 && typingTick % 6 === 0);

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
            : "inset 0 1px 2px rgba(255,255,255,0.35), 0 6px 14px -4px rgba(15,23,42,0.35)",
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

  const typingTiltZ = isTyping ? (typingTick % 2 === 0 ? -4 : 4) : 0;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex h-32 w-32 cursor-pointer shrink-0 items-center justify-center select-none sm:h-36 sm:w-36 ${
        isActive ? "robot-active" : ""
      } ${isHovered ? "robot-hovered" : ""} ${isTyping ? "robot-typing" : ""}`}
      aria-hidden="true"
    >
      {/* Seamless Ambient Aura */}
      <div
        className={`spring-bounce pointer-events-none absolute -inset-10 rounded-full transition-[transform,opacity] duration-500 ${
          isHovered || isActive || isTyping
            ? "scale-120 opacity-100"
            : "scale-100 opacity-75"
        }`}
        style={{
          background: `radial-gradient(circle, ${theme.beamColor1}34 0%, ${theme.beamColor2}20 36%, transparent 66%)`,
          willChange: "transform, opacity",
        }}
      />

      {/* 3D Mouse-Rotating Stage */}
      <div
        ref={stageRef}
        className="robot-3d-stage spring-bounce relative flex h-full w-full items-center justify-center transition-transform duration-200"
      >
        <div
          className={`robot-float-wrap spring-bounce relative flex h-28 w-28 items-center justify-center rounded-full transition-transform duration-400 active:scale-90 sm:h-32 sm:w-32 ${
            isHovered ? "-translate-y-3 scale-116" : "translate-y-0 scale-100"
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: isTyping
              ? `translateY(3px) rotateX(-12deg) rotateZ(${typingTiltZ}deg) scale(1.08)`
              : undefined,
            background: isDark
              ? `radial-gradient(circle at 34% 22%, rgba(84, 114, 174, 0.36) 0%, #0b101d 44%, #030408 82%, ${theme.beamColor2}2c 100%)`
              : `radial-gradient(circle at 34% 22%, rgba(110, 138, 198, 0.44) 0%, #0e1424 46%, #05070e 84%, ${theme.beamColor2}38 100%)`,
            border:
              isHovered || isTyping
                ? `1.5px solid ${theme.beamColor1}99`
                : "1px solid rgba(255, 255, 255, 0.18)",
            boxShadow: isDark
              ? `0 24px 48px -12px rgba(0,0,0,0.92), inset 0 2px 6px rgba(165, 200, 255, 0.28), inset -6px -10px 22px rgba(0,0,0,0.88), 0 0 32px -4px ${theme.beamColor1}55`
              : `0 22px 44px -14px rgba(15,23,42,0.45), inset 0 2px 6px rgba(200, 225, 255, 0.36), inset -6px -10px 22px rgba(0,0,0,0.85), 0 0 28px -4px ${theme.beamColor1}44`,
          }}
        >
          {/* Curved Top-Left Glass Rim Specular Highlight */}
          <div
            className="pointer-events-none absolute top-2 left-4 h-9 w-18 rounded-full opacity-40"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.68) 0%, transparent 70%)",
              transform: "rotate(-24deg)",
            }}
          />

          {/* Circular Recessed Glowing Dot-Matrix Lens */}
          <div
            ref={faceRef}
            className="spring-bounce relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full transition-transform duration-200 sm:h-24 sm:w-24"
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

            {/* Pure Glowing White Circular Eyes + Playful Wink */}
            <svg
              viewBox="0 0 56 30"
              className="relative z-10 h-7 w-13 overflow-visible sm:h-8 sm:w-14"
              style={{
                filter: `drop-shadow(0 0 6px #ffffff) drop-shadow(0 0 12px ${theme.beamColor1})`,
              }}
            >
              <g className="robot-eye" style={{ transformOrigin: "17px 15px" }}>
                <circle
                  cx="17"
                  cy="15"
                  r={isHovered ? "5.2" : isTyping ? "5.4" : "4.8"}
                  fill="#FFFFFF"
                />
              </g>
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
