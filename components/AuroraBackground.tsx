/* Pure CSS aurora — zero JS, zero canvas, zero freezing */
export default function AuroraBackground() {
  return (
    <div aria-hidden style={{
      position: "fixed", inset: 0, zIndex: 0,
      pointerEvents: "none", overflow: "hidden",
    }}>
      {/* Orb 1 — teal top-left */}
      <div style={{
        position: "absolute",
        width: "55vw", height: "55vw",
        maxWidth: 800, maxHeight: 800,
        top: "-15%", left: "-10%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,245,212,0.13) 0%, rgba(0,245,212,0.04) 50%, transparent 72%)",
        filter: "blur(1px)",
        animation: "orb-1 22s ease-in-out infinite",
      }} />
      {/* Orb 2 — blue top-right */}
      <div style={{
        position: "absolute",
        width: "50vw", height: "50vw",
        maxWidth: 720, maxHeight: 720,
        top: "-5%", right: "-12%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,187,255,0.11) 0%, rgba(0,187,255,0.03) 50%, transparent 72%)",
        filter: "blur(1px)",
        animation: "orb-2 28s ease-in-out infinite",
      }} />
      {/* Orb 3 — purple bottom */}
      <div style={{
        position: "absolute",
        width: "60vw", height: "60vw",
        maxWidth: 900, maxHeight: 900,
        bottom: "-20%", left: "20%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(123,97,255,0.10) 0%, rgba(123,97,255,0.03) 50%, transparent 72%)",
        filter: "blur(1px)",
        animation: "orb-3 34s ease-in-out infinite",
      }} />

      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
        `,
        backgroundSize: "72px 72px",
      }} />

      {/* Very subtle noise */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        opacity: 0.02,
        mixBlendMode: "overlay",
      }} />
    </div>
  );
}
