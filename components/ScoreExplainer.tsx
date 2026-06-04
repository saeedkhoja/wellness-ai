"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Moon, Zap, Brain, Sparkles, Eye } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";
import { useIsMobile } from "./useMediaQuery";

const CARDS = [
  { icon: Moon,     color: "#00BBFF", title: "Sleep",      plain: "How rested you look — puffiness, tired eyes and skin freshness.",  good: "Higher is better" },
  { icon: Zap,      color: "#00F5D4", title: "Energy",     plain: "Your vitality right now — facial brightness and muscle tone.",      good: "Higher is better" },
  { icon: Brain,    color: "#7B61FF", title: "Stress",     plain: "Tension signs in your brow, jaw and forehead micro-expressions.",   good: "Lower is better" },
  { icon: Sparkles, color: "#FFC857", title: "Skin",       plain: "Complexion health — tone, hydration and clarity of your skin.",     good: "Higher is better" },
  { icon: Eye,      color: "#00E676", title: "Dark Eyes",  plain: "Under-eye shadows and puffiness — a classic sign of fatigue.",      good: "Lower is better" },
];

export default function ScoreExplainer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();

  return (
    <section ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <SectionHeader
            eyebrow="What Each Score Means"
            title="Simple scores,"
            titleGradient="real meaning"
            subtitle="No medical jargon — just clear signals about how you're doing."
          />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              style={{
                display: "flex", alignItems: "center", gap: 18,
                borderRadius: 20, padding: isMobile ? "20px" : "24px 26px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)",
                position: "relative", overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 3, background: c.color }} />
              <div style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0, background: `${c.color}12`, border: `1px solid ${c.color}28`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <c.icon size={24} color={c.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{c.title}</h3>
                  <span style={{ fontSize: 11, fontWeight: 600, color: c.color, padding: "3px 10px", borderRadius: 9999, background: `${c.color}12`, border: `1px solid ${c.color}25` }}>{c.good}</span>
                </div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.55 }}>{c.plain}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
