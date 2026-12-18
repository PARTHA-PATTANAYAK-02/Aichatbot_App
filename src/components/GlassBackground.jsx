/**
 * Subtle, eye-friendly full-viewport ambient wash (soft at bottom, calm at top)
 * paired with a delicate 42px square spatial grid overlay.
 * Bottom aura moves gently on the empty screen (isLive=true) and settles calmly once chat starts.
 */
export default function GlassBackground({ theme, isDark, isActive, isLive = true }) {
  const bottomGlow = isDark
    ? `radial-gradient(ellipse 90% 52% at 50% 102%, ${theme.beamColor1}20 0%, ${theme.beamColor2}14 42%, transparent 74%)`
    : `radial-gradient(ellipse 90% 52% at 50% 102%, ${theme.beamColor1}1a 0%, ${theme.beamColor2}12 44%, transparent 76%)`;

  const topSubtleGlow = isDark
    ? `radial-gradient(ellipse 68% 32% at 50% -6%, ${theme.beamColor1}0b 0%, transparent 72%)`
    : `radial-gradient(ellipse 68% 32% at 50% -6%, ${theme.beamColor1}0e 0%, transparent 72%)`;

  const liveWaveLeft = isDark
    ? `radial-gradient(ellipse 54% 38% at 28% 102%, ${theme.beamColor1}22 0%, transparent 72%)`
    : `radial-gradient(ellipse 54% 38% at 28% 102%, ${theme.beamColor1}1c 0%, transparent 72%)`;

  const liveWaveRight = isDark
    ? `radial-gradient(ellipse 54% 38% at 72% 102%, ${theme.beamColor2}20 0%, transparent 72%)`
    : `radial-gradient(ellipse 54% 38% at 72% 102%, ${theme.beamColor2}18 0%, transparent 72%)`;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Calm Base Gradient (subtle, zero harsh glare) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `${bottomGlow}, ${topSubtleGlow}`,
          opacity: isLive ? (isActive ? 1 : 0.85) : 0.38,
        }}
      />

      {/* Gentle Live Bottom Aurora — Active on empty screen only, fades out once chat starts */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isLive ? "aurora-live-1 opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: liveWaveLeft }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isLive ? "aurora-live-2 opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: liveWaveRight }}
      />

      {/* Delicate 42px Square Spatial Grid Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridColor} 1px, transparent 1px)`,
          backgroundSize: "42px 42px",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 50% 55%, black 30%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 50% 55%, black 30%, transparent 92%)",
        }}
      />
    </div>
  );
}
