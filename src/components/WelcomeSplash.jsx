import PodBot3D from "./PodBot3D";
import { NoviLogo } from "./AnimatedPrimitives";

export default function WelcomeSplash({
  phase,
  onDismiss,
  theme,
  isDark,
}) {
  return (
    <div
      onClick={onDismiss}
      className={`spring-bounce relative z-50 flex h-full w-full cursor-pointer flex-col items-center justify-center px-6 text-center transition-all duration-400 ${
        phase === "exiting" ? "scale-95 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <div className="animate-pop-spring flex flex-col items-center">
        <PodBot3D size="lg" isActive theme={theme} isDark={isDark} />

        <div
          className="animate-pop-spring mt-6 flex items-center gap-3"
          style={{ animationDelay: "90ms" }}
        >
          <NoviLogo size={42} isDark={isDark} />
          <div className="text-left">
            <h1
              className={`bg-gradient-to-r bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl ${
                isDark ? theme.headingGradient : theme.headingGradientLight
              }`}
            >
              Welcome to Novi.
            </h1>
            <p
              className={`text-[11px] font-bold tracking-[0.24em] ${
                isDark ? theme.iconTextDark : theme.iconTextLight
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
            style={{ background: theme.buttonGradient }}
          />
        </div>

        <span
          className={`animate-pop-spring mt-3 text-xs font-medium ${
            isDark ? "text-zinc-400" : "text-slate-500"
          }`}
          style={{ animationDelay: "220ms" }}
        >
          Initializing workspace… tap to enter
        </span>
      </div>
    </div>
  );
}
