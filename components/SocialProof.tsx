"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container, Divider } from "./Section";

const STATS = [
  { display: "1.2M+", label: "Scans Completed",  sub: "and growing every day",  color: "#00F5D4" },
  { display: "96%",   label: "User Satisfaction", sub: "across all platforms",   color: "#00BBFF" },
  { display: "50+",   label: "Countries",         sub: "worldwide adoption",     color: "#7B61FF" },
  { display: "< 5s",  label: "Analysis Time",     sub: "blazing fast results",   color: "#00E676" },
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} style={{ position: "relative", padding: "80px 0" }}>
      <Divider />
      <Container>
        <motion.p
          style={{ textAlign: "center", fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 52 }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}
        >
          Trusted by health-conscious people worldwide
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              style={{
                borderRadius: 20,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "28px 24px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }} />
              <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${s.color}08, transparent 60%)`, pointerEvents: "none" }} />
              <div style={{ fontSize: 46, fontWeight: 900, color: s.color, lineHeight: 1, marginBottom: 10 }}>{s.display}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
