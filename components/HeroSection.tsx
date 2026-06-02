"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import PhoneMockup from "./PhoneMockup";

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.10, delayChildren: 0.1 } } };

export default function HeroSection() {
  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      paddingTop: 80,
      overflow: "hidden",
    }}>
      {/* Subtle center glow */}
      <div style={{
        position: "absolute", top: "35%", left: "55%",
        transform: "translate(-50%,-50%)",
        width: 600, height: 500,
        background: "radial-gradient(ellipse, rgba(0,187,255,0.06) 0%, rgba(123,97,255,0.04) 50%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />

      {/* Max-width centered wrapper */}
      <div style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "80px 48px",
        position: "relative",
        zIndex: 2,
      }}>
        {/* Two-column grid using flex (avoids Tailwind/inline conflicts) */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 64,
          flexWrap: "wrap",
        }}>
          {/* ── Left text column ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            style={{ flex: "1 1 420px", minWidth: 300 }}
          >
            {/* Badge */}
            <motion.div variants={item} style={{ marginBottom: 28 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "7px 16px", borderRadius: 9999,
                background: "rgba(0,245,212,0.08)",
                border: "1px solid rgba(0,245,212,0.2)",
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#00F5D4",
                  boxShadow: "0 0 10px rgba(0,245,212,0.9)",
                  animation: "pulse-dot 2s ease-in-out infinite",
                }} />
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)" }}>
                  AI-Powered Wellness Analysis
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={item} style={{
              fontSize: "clamp(38px, 5.5vw, 68px)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              marginBottom: 22,
              color: "#fff",
            }}>
              See What Your<br />
              Face Says About<br />
              <span style={{
                background: "linear-gradient(135deg, #00F5D4 0%, #00BBFF 50%, #7B61FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Your Wellbeing.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p variants={item} style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.52)",
              lineHeight: 1.7,
              maxWidth: 440,
              marginBottom: 40,
            }}>
              Upload a selfie and receive AI-powered wellness insights in seconds.
              Sleep quality, energy, stress, skin — all in one scan.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 44 }}>
              <a href="#upload"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "15px 32px", borderRadius: 9999,
                  background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
                  backgroundSize: "200% 200%",
                  animation: "gradient-shift 5s ease infinite",
                  color: "#000", fontSize: 16, fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0 0 36px rgba(0,245,212,0.28)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "scale(1.04) translateY(-2px)";
                  el.style.boxShadow = "0 0 56px rgba(0,245,212,0.5)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "scale(1) translateY(0)";
                  el.style.boxShadow = "0 0 36px rgba(0,245,212,0.28)";
                }}
              >
                Analyze My Face
                <ArrowRight size={18} strokeWidth={2.5} />
              </a>

              <a href="#how-it-works"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "15px 28px", borderRadius: 9999,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 16, fontWeight: 500,
                  textDecoration: "none",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.24)";
                  el.style.background = "rgba(255,255,255,0.08)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.12)";
                  el.style.background = "rgba(255,255,255,0.05)";
                }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: "rgba(0,187,255,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Play size={12} color="#00BBFF" style={{ marginLeft: 2 }} />
                </div>
                See How It Works
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={item} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex" }}>
                {[
                  ["A","#00F5D4","#00BBFF"],
                  ["J","#00BBFF","#7B61FF"],
                  ["S","#7B61FF","#00F5D4"],
                  ["M","#00E676","#00BBFF"],
                  ["R","#FFC857","#00E676"],
                ].map(([init, c1, c2], i) => (
                  <div key={i} style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${c1}, ${c2})`,
                    border: "2px solid #050505",
                    marginLeft: i === 0 ? 0 : -8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800, color: "#000",
                    zIndex: 5 - i,
                  }}>{init}</div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>1.2M+ scans completed</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Join millions discovering their wellness</div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Phone mockup ── */}
          <motion.div
            style={{ flex: "1 1 320px", display: "flex", justifyContent: "center", position: "relative", minWidth: 300 }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a href="#how-it-works"
        style={{
          position: "absolute", bottom: 28, left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          textDecoration: "none",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 28, height: 44, borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex", alignItems: "flex-start", justifyContent: "center",
            padding: "6px 0",
          }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 4, height: 8, borderRadius: 2, background: "rgba(255,255,255,0.3)" }}
          />
        </motion.div>
      </motion.a>
    </section>
  );
}
