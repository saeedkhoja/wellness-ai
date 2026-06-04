"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Trash2, EyeOff, HeartHandshake } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";
import { useIsMobile } from "./useMediaQuery";

const POINTS = [
  { icon: Lock,          color: "#00F5D4", title: "Encrypted analysis",   desc: "Your photo is processed securely and never written to disk." },
  { icon: Trash2,        color: "#00BBFF", title: "Deleted instantly",    desc: "Nothing is saved. Close the page and it's gone for good." },
  { icon: EyeOff,        color: "#7B61FF", title: "Never shared",         desc: "We don't sell, share, or train AI on your images. Ever." },
  { icon: HeartHandshake,color: "#00E676", title: "Not a diagnosis",      desc: "Friendly wellness insights — not medical advice." },
];

export default function PrivacySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();

  return (
    <section id="privacy" ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 560, height: 360, background: "radial-gradient(ellipse,rgba(0,245,212,0.04),transparent 65%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <SectionHeader
            eyebrow="Your Privacy"
            title="Your face stays"
            titleGradient="yours"
            subtitle="Four simple promises. No fine print, no data harvesting."
          />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: 16 }}>
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              whileHover={{ y: -4 }}
              style={{
                display: "flex", alignItems: "center", gap: 18,
                borderRadius: 20, padding: isMobile ? "20px" : "26px 28px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)",
                position: "relative", overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${p.color}55,transparent)` }} />
              <div style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0, background: `${p.color}12`, border: `1px solid ${p.color}28`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p.icon size={24} color={p.color} />
              </div>
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 5 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.55 }}>{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
