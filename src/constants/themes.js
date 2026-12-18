import {
  CodeXmlIcon,
  FileTextIcon,
  LayersIcon,
  SparklesIcon,
} from "@animateicons/react/lucide";

export const UI_THEMES = {
  obsidian: {
    id: "obsidian",
    name: "Iridescent Prism",
    dotStyle: "linear-gradient(135deg, #38bdf8, #a855f7, #fb923c)",
    dotRing: "ring-sky-400",
    headingGradient: "from-sky-300 via-violet-300 to-amber-200",
    headingGradientLight: "from-sky-600 via-indigo-600 to-fuchsia-600",
    buttonGradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    iridescentRim: "linear-gradient(135deg, rgba(56,189,248,0.55), rgba(168,85,247,0.45), rgba(251,146,60,0.45))",
    auroraTopDark: "radial-gradient(circle, rgba(56,189,248,0.18), rgba(139,92,246,0.14) 45%, transparent 72%)",
    auroraBottomDark: "radial-gradient(circle, rgba(251,146,60,0.12), rgba(56,189,248,0.10) 48%, transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(56,189,248,0.18), rgba(168,85,247,0.14) 48%, transparent 72%)",
    auroraBottomLight: "radial-gradient(circle, rgba(251,146,60,0.12), rgba(56,189,248,0.10) 50%, transparent 72%)",
    iconTextDark: "text-sky-300",
    iconTextLight: "text-indigo-600",
    activeRowDark: "border-sky-400/45 bg-sky-500/15 text-white",
    activeRowLight: "border-indigo-300 bg-indigo-50/90 text-slate-900",
    inlineCodeDark: "border-sky-400/30 bg-sky-950/75 text-sky-200",
    inlineCodeLight: "border-indigo-300 bg-indigo-100/90 text-indigo-950",
    userBgDark: "linear-gradient(135deg, rgba(30, 58, 95, 0.45) 0%, rgba(76, 29, 149, 0.36) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(224, 242, 254, 0.72) 0%, rgba(237, 233, 254, 0.68) 100%)",
    aiBgDark: "linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(17, 24, 39, 0.56) 60%, rgba(10, 14, 24, 0.65) 100%)",
    aiBgLight: "linear-gradient(155deg, rgba(255, 255, 255, 0.82) 0%, rgba(241, 245, 249, 0.68) 100%)",
    quoteDark: "border-sky-400 bg-sky-500/10 text-zinc-100",
    quoteLight: "border-indigo-500 bg-indigo-50 text-slate-900",
    bulletDotDark: "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]",
    bulletDotLight: "bg-indigo-600 shadow-[0_0_6px_rgba(79,70,229,0.5)]",
    gridColor: "rgba(148, 163, 184, 0.045)",
    beamColor1: "#38bdf8",
    beamColor2: "#a855f7",
  },
  cyber: {
    id: "cyber",
    name: "Cyber Aqua",
    dotStyle: "linear-gradient(135deg, #34d399, #06b6d4)",
    dotRing: "ring-emerald-400",
    headingGradient: "from-emerald-300 via-teal-200 to-cyan-300",
    headingGradientLight: "from-emerald-600 via-teal-600 to-cyan-700",
    buttonGradient: "linear-gradient(135deg, #10b981, #0891b2)",
    iridescentRim: "linear-gradient(135deg, rgba(52,211,153,0.55), rgba(6,182,212,0.45), rgba(167,243,208,0.4))",
    auroraTopDark: "radial-gradient(circle, rgba(16,185,129,0.18), rgba(6,182,212,0.14) 48%, transparent 72%)",
    auroraBottomDark: "radial-gradient(circle, rgba(6,182,212,0.14), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(16,185,129,0.16), rgba(6,182,212,0.12) 48%, transparent 72%)",
    auroraBottomLight: "radial-gradient(circle, rgba(6,182,212,0.10), transparent 72%)",
    iconTextDark: "text-emerald-300",
    iconTextLight: "text-emerald-700",
    activeRowDark: "border-emerald-400/45 bg-emerald-500/15 text-white",
    activeRowLight: "border-emerald-300 bg-emerald-50/90 text-slate-900",
    inlineCodeDark: "border-emerald-400/30 bg-emerald-950/75 text-emerald-200",
    inlineCodeLight: "border-emerald-300 bg-emerald-100/90 text-emerald-950",
    userBgDark: "linear-gradient(135deg, rgba(10, 52, 44, 0.45) 0%, rgba(12, 54, 66, 0.40) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(209, 250, 229, 0.72) 0%, rgba(207, 250, 254, 0.68) 100%)",
    aiBgDark: "linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(14, 28, 30, 0.56) 60%, rgba(8, 17, 20, 0.65) 100%)",
    aiBgLight: "linear-gradient(155deg, rgba(255, 255, 255, 0.82) 0%, rgba(236, 253, 245, 0.68) 100%)",
    quoteDark: "border-emerald-400 bg-emerald-500/10 text-zinc-100",
    quoteLight: "border-emerald-600 bg-emerald-50 text-slate-900",
    bulletDotDark: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]",
    bulletDotLight: "bg-emerald-600 shadow-[0_0_6px_rgba(5,150,105,0.5)]",
    gridColor: "rgba(148, 163, 184, 0.045)",
    beamColor1: "#34d399",
    beamColor2: "#06b6d4",
  },
  solaris: {
    id: "solaris",
    name: "Solaris Dawn",
    dotStyle: "linear-gradient(135deg, #fbbf24, #fb7185)",
    dotRing: "ring-amber-400",
    headingGradient: "from-amber-200 via-orange-300 to-rose-300",
    headingGradientLight: "from-amber-600 via-orange-600 to-rose-600",
    buttonGradient: "linear-gradient(135deg, #f59e0b, #e11d48)",
    iridescentRim: "linear-gradient(135deg, rgba(251,191,36,0.55), rgba(251,113,133,0.45), rgba(253,186,116,0.45))",
    auroraTopDark: "radial-gradient(circle, rgba(245,158,11,0.16), rgba(244,63,94,0.13) 48%, transparent 72%)",
    auroraBottomDark: "radial-gradient(circle, rgba(249,115,22,0.13), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(245,158,11,0.16), rgba(244,63,94,0.11) 48%, transparent 72%)",
    auroraBottomLight: "radial-gradient(circle, rgba(245,158,11,0.09), transparent 72%)",
    iconTextDark: "text-amber-300",
    iconTextLight: "text-amber-700",
    activeRowDark: "border-amber-400/45 bg-amber-500/15 text-white",
    activeRowLight: "border-amber-300 bg-amber-50/90 text-slate-900",
    inlineCodeDark: "border-amber-400/30 bg-amber-950/75 text-amber-200",
    inlineCodeLight: "border-amber-300 bg-amber-100/90 text-amber-950",
    userBgDark: "linear-gradient(135deg, rgba(58, 36, 14, 0.45) 0%, rgba(66, 22, 34, 0.40) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(254, 243, 199, 0.72) 0%, rgba(255, 228, 230, 0.68) 100%)",
    aiBgDark: "linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(30, 22, 18, 0.56) 60%, rgba(16, 12, 12, 0.65) 100%)",
    aiBgLight: "linear-gradient(155deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 251, 235, 0.68) 100%)",
    quoteDark: "border-amber-400 bg-amber-500/10 text-zinc-100",
    quoteLight: "border-amber-600 bg-amber-50 text-slate-900",
    bulletDotDark: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]",
    bulletDotLight: "bg-amber-600 shadow-[0_0_6px_rgba(217,119,6,0.5)]",
    gridColor: "rgba(148, 163, 184, 0.045)",
    beamColor1: "#fbbf24",
    beamColor2: "#fb7185",
  },
  holo: {
    id: "holo",
    name: "Holo Frost",
    dotStyle: "linear-gradient(135deg, #e879f9, #38bdf8)",
    dotRing: "ring-fuchsia-400",
    headingGradient: "from-fuchsia-300 via-sky-300 to-indigo-300",
    headingGradientLight: "from-fuchsia-600 via-sky-600 to-indigo-600",
    buttonGradient: "linear-gradient(135deg, #d946ef, #0ea5e9)",
    iridescentRim: "linear-gradient(135deg, rgba(232,121,249,0.55), rgba(56,189,248,0.45), rgba(165,180,252,0.45))",
    auroraTopDark: "radial-gradient(circle, rgba(217,70,239,0.17), rgba(56,189,248,0.15) 48%, transparent 72%)",
    auroraBottomDark: "radial-gradient(circle, rgba(56,189,248,0.14), transparent 72%)",
    auroraTopLight: "radial-gradient(circle, rgba(217,70,239,0.14), rgba(56,189,248,0.13) 48%, transparent 72%)",
    auroraBottomLight: "radial-gradient(circle, rgba(56,189,248,0.10), transparent 72%)",
    iconTextDark: "text-fuchsia-300",
    iconTextLight: "text-fuchsia-700",
    activeRowDark: "border-fuchsia-400/45 bg-fuchsia-500/15 text-white",
    activeRowLight: "border-fuchsia-300 bg-fuchsia-50/90 text-slate-900",
    inlineCodeDark: "border-fuchsia-400/30 bg-fuchsia-950/75 text-fuchsia-200",
    inlineCodeLight: "border-fuchsia-300 bg-fuchsia-100/90 text-fuchsia-950",
    userBgDark: "linear-gradient(135deg, rgba(56, 20, 68, 0.45) 0%, rgba(18, 42, 68, 0.40) 100%)",
    userBgLight: "linear-gradient(135deg, rgba(250, 232, 255, 0.72) 0%, rgba(224, 242, 254, 0.68) 100%)",
    aiBgDark: "linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(30, 20, 44, 0.56) 60%, rgba(14, 12, 24, 0.65) 100%)",
    aiBgLight: "linear-gradient(155deg, rgba(255, 255, 255, 0.82) 0%, rgba(253, 244, 255, 0.68) 100%)",
    quoteDark: "border-fuchsia-400 bg-fuchsia-500/10 text-zinc-100",
    quoteLight: "border-fuchsia-600 bg-fuchsia-50 text-slate-900",
    bulletDotDark: "bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.85)]",
    bulletDotLight: "bg-fuchsia-600 shadow-[0_0_6px_rgba(192,38,211,0.5)]",
    gridColor: "rgba(148, 163, 184, 0.045)",
    beamColor1: "#e879f9",
    beamColor2: "#38bdf8",
  },
};

export const SUGGESTIONS = [
  {
    id: "surprise",
    title: "Surprise me!",
    subtitle: "Spark a creative idea or concept.",
    icon: SparklesIcon,
    prompt:
      "Surprise me with a fresh, inspiring 3D glassmorphism UI concept and a clean React snippet.",
  },
  {
    id: "shaders",
    title: "3D Shaders",
    subtitle: "Iridescent glass & dot-matrix glow.",
    icon: LayersIcon,
    prompt:
      "Explain how to build an iridescent 3D glassmorphism card with CSS gradients, inner glow, and GLSL Fresnel highlights.",
  },
  {
    id: "summarize",
    title: "Summarize",
    subtitle: "Turn long text into crisp bullets.",
    icon: FileTextIcon,
    prompt:
      "Give me a clean 5-point framework for summarizing complex technical docs quickly.",
  },
  {
    id: "code",
    title: "Clean Code",
    subtitle: "Modular React architecture tips.",
    icon: CodeXmlIcon,
    prompt:
      "Show me best practices for splitting a large React App.jsx into clean, reusable components and custom services.",
  },
];

export function buildMockReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("shader") || lower.includes("glass")) {
    return `### 3D Iridescent Glassmorphism Guide

Combine **translucent fill**, **inner specular glow**, and **soft iridescent edge highlights** to give glass surfaces physical 3D depth.

> **Key Settings:** Keep background fill subtle (\`10%–20%\`), add \`inset 0 1px 0 rgba(255,255,255,0.3)\`, and pair with vibrant ambient light blobs behind the card.

- **Fill:** Transparent frosted tint with \`backdrop-filter\`
- **Border:** Crisp \`1px\` specular edge
- **Inner Glow:** Soft \`inset 0 0 20px rgba(255,255,255,0.12)\`

\`\`\`css
.glass-card-3d {
  background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(16,22,38,0.5));
  border: 1px solid rgba(255,255,255,0.22);
  box-shadow: 0 20px 40px -14px rgba(0,0,0,0.6), inset 0 0 20px rgba(255,255,255,0.08);
}
\`\`\``;
  }

  return `### Novi AI Synthesis

Here is a clean breakdown for **${prompt.slice(0, 90)}${prompt.length > 90 ? "…" : ""}**:

- **Modular Components:** Split UI into focused modules under \`src/components/\`
- **Dual Theme Ready:** Seamless Dark & Light 3D glassmorphism tokens
- **Reactive Bot Core:** Live mouse tilt, hover wink, and typing awareness

\`\`\`js
export const studio = {
  name: "Novi.",
  architecture: "modular-components",
  glass: "3d-iridescent",
};
\`\`\``;
}
