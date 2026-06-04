"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, ShieldCheck, UserX, Brain, Gift, Globe } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";
import { useIsMobile } from "./useMediaQuery";

const F = [
  { icon: Clock,       color: "#00F5D4", title: "Instant",        desc: "Full results in under 5 seconds." },
  { icon: ShieldCheck, color: "#00BBFF", title: "Private",        desc: "Photos analyzed, never stored." },
  { icon: UserX,       color: "#7B61FF", title: "No Signup",      desc: "No account or email needed." },
  { icon: Brain,       color: "#FFC857", title: "AI Powered",     desc: "Trained on millions of data points." },
  { icon: Gift,        color: "#00E676", title: "Free",           desc: "Core scanning costs nothing." },
  { icon: Globe,       color: "#FF6B9D", title: "Works Anywhere", desc: "50+ countries, all skin tones." },
];

export default function WhyPeopleLoveIt() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();

  return (
    <section ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <SectionHeader eyebrow="Why People Love It" title="Everything you need," titleGradient="nothing you don't" />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(3,1fr)", gap: isMobile ? 12 : 16 }}>
          {F.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              style={{
                borderRadius: 20, padding: isMobile ? "22px 16px" : "30px 26px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                textAlign: isMobile ? "center" : "left", position: "relative", overflow: "hidden",
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 15,
                background: `${f.color}12`, border: `1px solid ${f.color}25`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 16, marginInline: isMobile ? "auto" : 0,
              }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize: isMobile ? 16 : 18, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{f.title}</h3>
              <p style={{ fontSize: isMobile ? 13 : 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.55 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
