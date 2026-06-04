"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Moon, Zap, Brain, Eye, Sparkles, Heart } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";
import { useIsMobile } from "./useMediaQuery";

const METRICS = [
  { label: "Sleep",      icon: Moon,     color: "#00BBFF", value: 92 },
  { label: "Energy",     icon: Zap,      color: "#00F5D4", value: 87 },
  { label: "Stress",     icon: Brain,    color: "#00E676", value: 94 },
  { label: "Skin",       icon: Sparkles, color: "#7B61FF", value: 64 },
  { label: "Dark Eyes",  icon: Eye,      color: "#FFC857", value: 93 },
  { label: "Recovery",   icon: Heart,    color: "#FF6B9D", value: 89 },
];

function Ring({ value, color, size = 72 }: { value: number; color: string; size?: number }) {
  const r = size / 2 - 5;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={4} />
      <motion.circle
        cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c - (value / 100) * c }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ filter: `drop-shadow(0 0 5px ${color}70)` }}
      />
    </svg>
  );
}

export default function AnalysisShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();

  return (
    <section id="features" ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 380, background: "radial-gradient(ellipse,rgba(0,187,255,0.05),transparent 65%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <SectionHeader
            eyebrow="The Dashboard"
            title="Your whole wellness,"
            titleGradient="one clear screen"
            subtitle="Six simple scores tell you exactly how your body is doing today."
          />
        </motion.div>

        {/* Clean dashboard panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            borderRadius: 28,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.09)",
            padding: isMobile ? 20 : 32,
            position: "relative", overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,rgba(0,245,212,0.5),rgba(123,97,255,0.5),transparent)" }} />

          {/* Top row: overall + live */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isMobile ? 24 : 32, flexWrap: "wrap", gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 6, fontWeight: 500 }}>Overall Wellness</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span className="g-text" style={{ fontSize: isMobile ? 52 : 64, fontWeight: 900, lineHeight: 1 }}>93</span>
                <span style={{ fontSize: 22, color: "rgba(255,255,255,0.3)", fontWeight: 700 }}>/100</span>
                <span style={{ marginLeft: 8, fontSize: 13, fontWeight: 700, color: "#00E676", padding: "4px 12px", borderRadius: 9999, background: "rgba(0,230,118,0.12)", border: "1px solid rgba(0,230,118,0.3)" }}>Excellent</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 14px", borderRadius: 9999, background: "rgba(0,230,118,0.08)", border: "1px solid rgba(0,230,118,0.2)" }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00E676", animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 12, color: "#00E676", fontWeight: 600 }}>Live analysis</span>
            </div>
          </div>

          {/* Metric grid — calm, simple */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(3,1fr)", gap: isMobile ? 12 : 16 }}>
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.07 }}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  borderRadius: 18, padding: isMobile ? "14px" : "18px 20px",
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <Ring value={m.value} color={m.color} size={isMobile ? 56 : 64} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <m.icon size={isMobile ? 16 : 18} color={m.color} />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{m.value}<span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)" }}>%</span></div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4, fontWeight: 500 }}>{m.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
