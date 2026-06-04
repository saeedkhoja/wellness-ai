"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CheckCircle2, ScanFace } from "lucide-react";
import FaceModel3D from "./FaceModel3D";
import { useIsMobile } from "./useMediaQuery";

const STAGE_LABEL = ["Detecting face…", "Mapping 468 landmarks…", "Analyzing wellness…", "Analysis complete"];
const METRICS = [
  { label: "Overall", val: 93, color: "#00F5D4" },
  { label: "Sleep",   val: 92, color: "#00BBFF" },
  { label: "Energy",  val: 87, color: "#00E676" },
  { label: "Stress",  val: 6,  color: "#00E676", invert: true },
];

export default function PhoneMockup() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [showResult, setShowResult] = useState(false);
  const [bars, setBars] = useState([0, 0, 0, 0]);
  const [conf, setConf] = useState(0);
  const isMobile = useIsMobile();

  // Detection loop
  useEffect(() => {
    let mounted = true;
    const run = () => {
      const timers: ReturnType<typeof setTimeout>[] = [];
      const set = (fn: () => void, ms: number) => timers.push(setTimeout(() => mounted && fn(), ms));

      setStage(0); setShowResult(false); setBars([0,0,0,0]); setConf(0);
      // confidence ramp during detect
      set(() => setConf(72), 400);
      set(() => setConf(91), 900);
      set(() => { setStage(1); setConf(98.7); }, 1500);
      set(() => setStage(2), 3000);
      set(() => setStage(3), 4500);
      set(() => setShowResult(true), 5000);
      set(() => setBars([93, 92, 87, 6]), 5300);
      set(() => run(), 9500); // loop
      return timers;
    };
    const timers = run();
    return () => { mounted = false; timers.forEach(clearTimeout); };
  }, []);

  const scale = isMobile ? 0.86 : 1;

  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${scale})` }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute", inset: -30, borderRadius: 70,
        background: "radial-gradient(ellipse at 50% 38%, rgba(0,245,212,0.16) 0%, rgba(123,97,255,0.09) 50%, transparent 70%)",
        filter: "blur(24px)", pointerEvents: "none",
      }} />

      {/* Phone */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: 280, height: 580, borderRadius: 50,
          background: "linear-gradient(155deg, #232327 0%, #0f0f12 100%)",
          border: "1px solid rgba(255,255,255,0.16)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(0,245,212,0.1)",
          position: "relative", overflow: "hidden", flexShrink: 0,
        }}
      >
        {/* Screen */}
        <div style={{
          position: "absolute", inset: 10, borderRadius: 42,
          background: "#06060c", overflow: "hidden",
          display: "flex", flexDirection: "column",
        }}>
          {/* Dynamic island */}
          <div style={{
            position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
            width: 86, height: 26, background: "#000", borderRadius: 14, zIndex: 20,
            display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 12, gap: 6,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#1c2530" }} />
          </div>

          {/* Status bar */}
          <div style={{ padding: "14px 22px 6px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 15 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>9:41</span>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>5G</span>
              <div style={{ width: 22, height: 11, borderRadius: 3, border: "1px solid rgba(255,255,255,0.4)", position: "relative", padding: 1.5 }}>
                <div style={{ width: "75%", height: "100%", borderRadius: 1, background: "#00E676" }} />
              </div>
            </div>
          </div>

          {/* App header */}
          <div style={{ padding: "4px 18px 10px", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: 7, background: "linear-gradient(135deg,#00F5D4,#7B61FF)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ScanFace size={13} color="#000" />
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Wellness Scan</span>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 9999, background: "rgba(255,80,80,0.12)" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#FF5050", animation: "pulse-dot 1.5s ease-in-out infinite" }} />
              <span style={{ fontSize: 8, fontWeight: 700, color: "#FF7070", letterSpacing: "0.05em" }}>REC</span>
            </div>
          </div>

          {/* Camera viewfinder with 3D face scan */}
          <div style={{ position: "relative", flex: 1, overflow: "hidden", margin: "0 12px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.06)", background: "radial-gradient(ellipse at 50% 42%, #0a1820 0%, #06080f 70%, #04050a 100%)" }}>
            {/* holographic floor grid */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,245,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.04) 1px, transparent 1px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse at 50% 50%, #000 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, #000 30%, transparent 75%)" }} />

            {/* Real WebGL 3D face point-cloud */}
            <FaceModel3D stage={stage} />

            {/* Face-detection bounding box (frames the head) */}
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={stage >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.4 }}
              style={{ position: "absolute", top: "16%", bottom: "16%", left: "20%", right: "20%", pointerEvents: "none" }}
            >
              {([["top","left"],["top","right"],["bottom","left"],["bottom","right"]] as const).map(([v,h],i) => (
                <div key={i} style={{
                  position: "absolute", [v]: -1, [h]: -1, width: 20, height: 20,
                  borderTop: v==="top" ? `2px solid ${stage===3?"#00E676":"#00F5D4"}` : "none",
                  borderBottom: v==="bottom" ? `2px solid ${stage===3?"#00E676":"#00F5D4"}` : "none",
                  borderLeft: h==="left" ? `2px solid ${stage===3?"#00E676":"#00F5D4"}` : "none",
                  borderRight: h==="right" ? `2px solid ${stage===3?"#00E676":"#00F5D4"}` : "none",
                  borderRadius: `${v==="top"&&h==="left"?5:0}px ${v==="top"&&h==="right"?5:0}px ${v==="bottom"&&h==="right"?5:0}px ${v==="bottom"&&h==="left"?5:0}px`,
                  transition: "border-color 0.5s",
                }} />
              ))}
            </motion.div>

            {/* Detection label chip (top-left over face) */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={stage >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "absolute", top: 12, left: 12,
                padding: "4px 9px", borderRadius: 8,
                background: stage === 3 ? "rgba(0,230,118,0.16)" : "rgba(0,245,212,0.14)",
                border: `1px solid ${stage === 3 ? "rgba(0,230,118,0.5)" : "rgba(0,245,212,0.45)"}`,
                backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
                display: "flex", alignItems: "center", gap: 5,
              }}
            >
              {stage === 3
                ? <CheckCircle2 size={11} color="#00E676" />
                : <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00F5D4", animation: "pulse-dot 1.2s ease-in-out infinite" }} />}
              <span style={{ fontSize: 9, fontWeight: 700, color: stage === 3 ? "#00E676" : "#00F5D4", letterSpacing: "0.03em" }}>
                FACE {stage === 3 ? "VERIFIED" : "DETECTED"}
              </span>
            </motion.div>

            {/* Confidence (top-right) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: conf > 0 ? 1 : 0 }}
              style={{
                position: "absolute", top: 12, right: 12,
                padding: "4px 9px", borderRadius: 8,
                background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>conf </span>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#00F5D4" }}>{conf.toFixed(1)}%</span>
            </motion.div>

            {/* Stage status (bottom center) */}
            <div style={{
              position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)",
              padding: "6px 14px", borderRadius: 9999,
              background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
              border: `1px solid ${stage === 3 ? "rgba(0,230,118,0.4)" : "rgba(0,245,212,0.3)"}`,
              whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6,
            }}>
              {stage < 3 && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#00F5D4", animation: "pulse-dot 1s ease-in-out infinite" }} />}
              <span style={{ fontSize: 10, fontWeight: 600, color: stage === 3 ? "#00E676" : "#fff", letterSpacing: "0.02em" }}>
                {STAGE_LABEL[stage]}
              </span>
            </div>
          </div>

          {/* Results panel slides up */}
          <motion.div
            animate={{ height: showResult ? "auto" : 0, opacity: showResult ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden", flexShrink: 0 }}
          >
            <div style={{ padding: "12px 14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Wellness Report</span>
                <div style={{ fontSize: 17, fontWeight: 900, background: "linear-gradient(135deg,#00F5D4,#00BBFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>93%</div>
              </div>
              {METRICS.map((m, i) => {
                const d = m.invert ? 100 - bars[i] : bars[i];
                return (
                  <div key={m.label} style={{ marginBottom: i < METRICS.length - 1 ? 7 : 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                      <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{m.label}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: m.color }}>{d}%</span>
                    </div>
                    <div style={{ height: 3, borderRadius: 9999, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                      <motion.div style={{ height: "100%", background: m.color, borderRadius: 9999 }}
                        initial={{ width: 0 }} animate={{ width: `${d}%` }} transition={{ duration: 0.9, delay: i * 0.1, ease: [0.4,0,0.2,1] }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Side buttons */}
        <div style={{ position: "absolute", right: -3, top: 130, width: 4, height: 62, borderRadius: "0 3px 3px 0", background: "linear-gradient(180deg,#2a2a2e,#18181b)" }} />
        <div style={{ position: "absolute", left: -3, top: 104, width: 4, height: 32, borderRadius: "3px 0 0 3px", background: "linear-gradient(180deg,#2a2a2e,#18181b)" }} />
        <div style={{ position: "absolute", left: -3, top: 146, width: 4, height: 50, borderRadius: "3px 0 0 3px", background: "linear-gradient(180deg,#2a2a2e,#18181b)" }} />
      </motion.div>

      {/* Floating badges (hidden on very small) */}
      {!isMobile && (
        <>
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "absolute", top: 56, right: -28, padding: "9px 14px", borderRadius: 13, background: "rgba(0,245,212,0.1)", border: "1px solid rgba(0,245,212,0.25)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", whiteSpace: "nowrap" }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "#00F5D4" }}>⚡ Real-time AI</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>468 landmarks</div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ position: "absolute", bottom: 96, left: -30, padding: "9px 14px", borderRadius: 13, background: "rgba(123,97,255,0.1)", border: "1px solid rgba(123,97,255,0.25)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", whiteSpace: "nowrap" }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "#7B61FF" }}>🔒 100% Private</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>Zero data stored</div>
          </motion.div>
        </>
      )}
    </div>
  );
}
