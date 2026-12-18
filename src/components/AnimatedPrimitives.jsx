import { createElement } from "react";
import { useIconHover } from "@animateicons/react";

/**
 * Button wrapper whose hover animates the child @animateicons/react/lucide icon.
 */
export function AnimatedButton({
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
        className: `shrink-0 overflow-visible ${iconClassName}`,
      })}
      {children}
    </button>
  );
}

/**
 * Anchor wrapper whose hover animates the child @animateicons/react/lucide icon.
 */
export function AnimatedAnchor({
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
        className: `shrink-0 overflow-visible ${iconClassName}`,
      })}
      {children}
    </a>
  );
}

/**
 * Sleek 3D translucent glass brand emblem ("N") with crisp border-box gradient rim & pulsing AI node.
 */
export function NoviLogo({ size = 36, isDark = true }) {
  return (
    <div
      className="spring-bounce relative flex shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 hover:scale-105"
      style={{
        width: size,
        height: size,
        border: "1.5px solid transparent",
        background: isDark
          ? "linear-gradient(145deg, rgba(22, 26, 42, 0.9), rgba(10, 13, 22, 0.94)) padding-box, linear-gradient(135deg, rgba(56,189,248,0.85), rgba(168,85,247,0.72), rgba(251,146,60,0.82)) border-box"
          : "linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(238, 242, 255, 0.9)) padding-box, linear-gradient(135deg, rgba(56,189,248,0.82), rgba(168,85,247,0.7), rgba(251,146,60,0.8)) border-box",
        boxShadow: isDark
          ? "0 6px 18px -6px rgba(56, 189, 248, 0.45), inset 0 1px 0 rgba(255,255,255,0.22)"
          : "0 6px 16px -6px rgba(99, 102, 241, 0.28), inset 0 1px 0 rgba(255,255,255,1)",
      }}
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 32 32"
        fill="none"
        aria-label="Novi Logo"
      >
        <defs>
          <linearGradient
            id="noviNGrad"
            x1="4"
            y1="4"
            x2="28"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>
        <path
          d="M8 24V8L24 24V8"
          stroke="url(#noviNGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8" r="2.3" fill="#38BDF8" />
        <circle cx="24" cy="24" r="2.3" fill="#F472B6" />
        <circle
          cx="24"
          cy="8"
          r="2.2"
          fill="#A855F7"
          className="animate-pulse"
        />
      </svg>
    </div>
  );
}
