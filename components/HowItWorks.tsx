"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, ScanFace, HeartPulse } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";
import { useIsMobile } from "./useMediaQuery";

const STEPS = [
  {
    num: "1", icon: Camera, color: "#00F5D4",
    title: "Take a Selfie",
    desc: "Snap or upload a photo. Any phone, any lighting — no app to install.",
    chip: "~10 seconds",
  },
  {
    num: "2", icon: ScanFace, color: "#00BBFF",
    title: "AI Scans Your Face",
    desc: "Our neural network reads 468 facial points to detect wellness signals.",
    chip: "AI vision",
  },
  {
    num: "3", icon: HeartPulse, color: "#7B61FF",
    title: "See Your Results",
    desc: "Get clear scores for sleep, energy, stress, skin and more — instantly.",
    chip: "Instant report",
  },
];

function Node({ step, active }: { step: typeof STEPS[0]; active: boolean }) {
  return (
    <div style={{ position: "relative", flexShrink: 0 }}>
      {/* glow */}
      <div style={{
        position: "absolute", inset: -6, borderRadius: "50%",
        background: `radial-gradient(circle, ${step.color}40, transparent 70%)`,
        opacity: active ? 1 : 0, transition: "opacity 0.5s", filter: "blur(6px)",
      }} />
      <div style={{
        position: "relative", width: 84, height: 84, borderRadius: "50%",
        background: "rgba(255,255,255,0.03)",
        border: `1.5px solid ${step.color}55`,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: active ? `0 0 28px ${step.color}30` : "none",
        transition: "box-shadow 0.5s",
      }}>
        <step.icon size={32} color={step.color} strokeWidth={1.8} />
        {/* number badge */}
        <div style={{
          position: "absolute", top: -6, right: -6,
          width: 30, height: 30, borderRadius: "50%",
          background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 900, color: "#000",
          border: "3px solid #050505",
        }}>{step.num}</div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();

  return (
    <section id="how-it-works" ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <SectionHeader
            eyebrow="How It Works"
            title="Three simple steps to"
            titleGradient="your wellness score"
            subtitle="No signup. No waiting. From selfie to insights in under a minute."
          />
        </motion.div>

        {isMobile ? (
          /* ── Mobile: vertical timeline ── */
          <div style={{ position: "relative", paddingLeft: 8 }}>
            {/* vertical connecting line */}
            <div style={{
              position: "absolute", left: 49, top: 30, bottom: 60,
              width: 2,
              background: "linear-gradient(180deg, #00F5D4, #00BBFF, #7B61FF)",
              opacity: 0.35,
            }} />
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: i < STEPS.length - 1 ? 36 : 0, position: "relative" }}
              >
                <Node step={step} active={inView} />
                <div style={{ paddingTop: 10 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 700, color: "#fff", marginBottom: 7 }}>{step.title}</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 10 }}>{step.desc}</p>
                  <span style={{
                    fontSize: 11, fontWeight: 600, color: step.color,
                    padding: "4px 12px", borderRadius: 9999,
                    background: `${step.color}14`, border: `1px solid ${step.color}28`,
                  }}>{step.chip}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* ── Desktop: horizontal connected flow ── */
          <div style={{ position: "relative" }}>
            {/* horizontal connecting line behind nodes */}
            <motion.div
              style={{
                position: "absolute", top: 42, left: "16.66%", right: "16.66%", height: 2,
                background: "linear-gradient(90deg, #00F5D4, #00BBFF, #7B61FF)",
                opacity: 0.3, transformOrigin: "left",
              }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.2 + i * 0.18 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", position: "relative" }}
                >
                  <Node step={step} active={inView} />
                  <h3 style={{ fontSize: 21, fontWeight: 700, color: "#fff", margin: "24px 0 10px" }}>{step.title}</h3>
                  <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, maxWidth: 280, marginBottom: 16 }}>{step.desc}</p>
                  <span style={{
                    fontSize: 12, fontWeight: 600, color: step.color,
                    padding: "5px 14px", borderRadius: 9999,
                    background: `${step.color}14`, border: `1px solid ${step.color}28`,
                  }}>{step.chip}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
