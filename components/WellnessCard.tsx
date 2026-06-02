"use client";
import { motion } from "framer-motion";
import { Moon, Zap, Brain, Sparkles, Eye, Heart } from "lucide-react";

const METRICS = [
  { label: "Sleep",     val: 92, icon: Moon,     color: "#00BBFF" },
  { label: "Energy",    val: 87, icon: Zap,      color: "#00F5D4" },
  { label: "Stress",    val: 94, icon: Brain,    color: "#00E676", note: "Low" },
  { label: "Skin",      val: 65, icon: Sparkles, color: "#7B61FF" },
  { label: "Dark Eyes", val: 93, icon: Eye,      color: "#00E676", note: "Min" },
];

function Bar({ val, color, delay }: { val: number; color: string; delay: number }) {
  return (
    <div style={{ flex: 1, height: 4, borderRadius: 9999, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <motion.div
        style={{ height: "100%", borderRadius: 9999, background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${val}%` }}
        transition={{ duration: 1.1, delay, ease: [0.4, 0, 0.2, 1] }}
      />
    </div>
  );
}

export default function WellnessCard() {
  return (
    <motion.div
      style={{
        width: 290,
        borderRadius: 24,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        padding: "26px 22px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 0 0 1px rgba(0,245,212,0.08), 0 32px 64px rgba(0,0,0,0.5), 0 0 80px rgba(0,245,212,0.08)",
        animation: "float-card 6s ease-in-out infinite",
      }}
    >
      {/* Top shimmer line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent 0%, rgba(0,245,212,0.7) 40%, rgba(0,187,255,0.7) 60%, transparent 100%)",
      }} />

      {/* Corner glow */}
      <div style={{
        position: "absolute", top: -40, right: -40,
        width: 120, height: 120, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,245,212,0.15), transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Overall score */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
        <div>
          <p style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 8 }}>
            Overall Wellness
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
            <motion.span
              style={{ fontSize: 56, fontWeight: 900, lineHeight: 1 }}
              className="g-text"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 200 }}
            >
              93
            </motion.span>
            <span style={{ fontSize: 22, fontWeight: 700, color: "rgba(255,255,255,0.25)" }}>%</span>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{
            width: 50, height: 50, borderRadius: 14,
            background: "rgba(0,245,212,0.1)",
            border: "1px solid rgba(0,245,212,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Heart size={20} color="#00F5D4" fill="rgba(0,245,212,0.2)" />
          </div>
          <div style={{
            position: "absolute", inset: -4, borderRadius: 18,
            border: "1px solid rgba(0,245,212,0.3)",
            animation: "ping-out 2.5s ease-out infinite",
          }} />
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            style={{ display: "flex", alignItems: "center", gap: 10 }}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
          >
            <div style={{
              width: 28, height: 28, borderRadius: 8, flexShrink: 0,
              background: `${m.color}14`,
              border: `1px solid ${m.color}28`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <m.icon size={13} color={m.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{m.label}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: m.color }}>{m.val}%</span>
              </div>
              <Bar val={m.val} color={m.color} delay={0.5 + i * 0.09} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 18, paddingTop: 16,
        borderTop: "1px solid rgba(255,255,255,0.07)",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{
          width: 7, height: 7, borderRadius: "50%", background: "#00E676",
          animation: "pulse-dot 2s ease-in-out infinite",
        }} />
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.32)" }}>Analysis complete · Just now</span>
      </div>
    </motion.div>
  );
}
