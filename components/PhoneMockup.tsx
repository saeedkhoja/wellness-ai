"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const STAGES = ["Detecting face…", "Mapping landmarks…", "Analyzing wellness…", "Complete!"];
const METRICS = [
  { label: "Overall",  val: 93, color: "#00F5D4" },
  { label: "Sleep",    val: 92, color: "#00BBFF" },
  { label: "Energy",   val: 87, color: "#00E676" },
  { label: "Stress",   val: 6,  color: "#00E676", invert: true },
];

// Face landmark positions (% of oval width/height)
const DOTS: [number, number][] = [
  [50,18],[30,32],[70,32],[22,44],[78,44],
  [36,55],[64,55],[28,66],[72,66],[42,58],[58,58],
  [50,68],[38,78],[62,78],[50,88],[32,46],[68,46],
];

export default function PhoneMockup() {
  const [stage, setStage] = useState(0);
  const [scanDone, setScanDone] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [barVals, setBarVals] = useState([0, 0, 0, 0]);

  useEffect(() => {
    // Cycle through stages
    const t1 = setTimeout(() => setStage(1), 1400);
    const t2 = setTimeout(() => setStage(2), 2800);
    const t3 = setTimeout(() => { setStage(3); setScanDone(true); }, 4200);
    const t4 = setTimeout(() => setShowResult(true), 4700);
    // Animate bars
    const t5 = setTimeout(() => setBarVals([93, 92, 87, 6]), 5000);
    // Loop
    const t6 = setTimeout(() => {
      setStage(0); setScanDone(false); setShowResult(false); setBarVals([0,0,0,0]);
    }, 8500);
    return () => [t1,t2,t3,t4,t5,t6].forEach(clearTimeout);
  }, []);

  // Restart loop when reset
  useEffect(() => {
    if (stage === 0 && !scanDone) {
      const t1 = setTimeout(() => setStage(1), 1400);
      const t2 = setTimeout(() => setStage(2), 2800);
      const t3 = setTimeout(() => { setStage(3); setScanDone(true); }, 4200);
      const t4 = setTimeout(() => setShowResult(true), 4700);
      const t5 = setTimeout(() => setBarVals([93, 92, 87, 6]), 5000);
      const t6 = setTimeout(() => {
        setStage(0); setScanDone(false); setShowResult(false); setBarVals([0,0,0,0]);
      }, 8500);
      return () => [t1,t2,t3,t4,t5,t6].forEach(clearTimeout);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const dotColor = scanDone ? "#00E676" : stage >= 1 ? "#00F5D4" : "rgba(0,245,212,0.4)";

  return (
    <div style={{
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {/* Outer glow */}
      <div style={{
        position: "absolute", inset: -24,
        borderRadius: 60,
        background: "radial-gradient(ellipse at 50% 40%, rgba(0,245,212,0.15) 0%, rgba(123,97,255,0.08) 50%, transparent 70%)",
        filter: "blur(20px)",
        pointerEvents: "none",
      }} />

      {/* Phone frame */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: 270,
          height: 560,
          borderRadius: 48,
          background: "linear-gradient(180deg, #1c1c1e 0%, #111113 100%)",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.06) inset, 0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(0,245,212,0.08)",
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Screen */}
        <div style={{
          position: "absolute",
          top: 10, left: 10, right: 10, bottom: 10,
          borderRadius: 40,
          background: "#080810",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}>
          {/* Status bar */}
          <div style={{
            padding: "12px 18px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>9:41</span>
            {/* Notch */}
            <div style={{
              width: 80, height: 20,
              background: "#1c1c1e",
              borderRadius: "0 0 14px 14px",
              position: "absolute",
              top: 10, left: "50%",
              transform: "translateX(-50%)",
            }} />
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>▶▶ ⬛</span>
          </div>

          {/* Camera viewfinder area */}
          <div style={{
            flex: 1,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, #080c14, #050810)",
            overflow: "hidden",
          }}>
            {/* Grid lines for camera feel */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }} />

            {/* Face silhouette */}
            <div style={{
              width: 130, height: 165,
              position: "relative",
            }}>
              {/* Face oval */}
              <div style={{
                position: "absolute", inset: 0,
                borderRadius: "50% 50% 45% 45%",
                border: `2px solid ${dotColor}`,
                boxShadow: `0 0 16px ${dotColor}40`,
                transition: "border-color 0.6s, box-shadow 0.6s",
              }} />

              {/* Landmark dots */}
              {DOTS.map(([x, y], i) => (
                <motion.div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 4, height: 4,
                    borderRadius: "50%",
                    background: dotColor,
                    left: `${x}%`, top: `${y}%`,
                    transform: "translate(-50%,-50%)",
                    boxShadow: `0 0 5px ${dotColor}`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={stage >= 1 ? { opacity: [0.4, 1, 0.4], scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{
                    opacity: { duration: 1.5, repeat: Infinity, delay: i * 0.05 },
                    scale: { duration: 0.3, delay: i * 0.04 },
                  }}
                />
              ))}

              {/* Scan line */}
              {!scanDone && stage >= 1 && (
                <div style={{
                  position: "absolute",
                  left: -10, right: -10,
                  height: 2,
                  background: "linear-gradient(90deg, transparent, #00F5D4, transparent)",
                  boxShadow: "0 0 8px rgba(0,245,212,0.6)",
                  animation: "scan-face 2.2s ease-in-out infinite",
                  borderRadius: 1,
                }} />
              )}

              {/* Corner brackets */}
              {[[-8,-8,1,1],[-8,"auto",1,"auto"],["auto",-8,"auto",1],["auto","auto","auto","auto"]].map((pos, i) => (
                <div key={i} style={{
                  position: "absolute",
                  top: pos[0] as number | "auto", left: pos[1] as number | "auto",
                  bottom: i >= 2 ? -8 : "auto", right: i % 2 === 1 ? -8 : "auto",
                  width: 16, height: 16,
                  borderTop: i < 2 ? `2px solid ${dotColor}` : "none",
                  borderBottom: i >= 2 ? `2px solid ${dotColor}` : "none",
                  borderLeft: (i === 0 || i === 2) ? `2px solid ${dotColor}` : "none",
                  borderRight: (i === 1 || i === 3) ? `2px solid ${dotColor}` : "none",
                  transition: "border-color 0.6s",
                }} />
              ))}
            </div>

            {/* Status chip */}
            <div style={{
              position: "absolute", bottom: 14,
              left: "50%", transform: "translateX(-50%)",
              padding: "5px 14px", borderRadius: 9999,
              background: scanDone ? "rgba(0,230,118,0.15)" : "rgba(0,245,212,0.1)",
              border: `1px solid ${scanDone ? "rgba(0,230,118,0.4)" : "rgba(0,245,212,0.35)"}`,
              whiteSpace: "nowrap",
              transition: "all 0.5s",
            }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: scanDone ? "#00E676" : "#00F5D4", letterSpacing: "0.05em" }}>
                {STAGES[stage]}
              </span>
            </div>
          </div>

          {/* Results panel */}
          <motion.div
            animate={{ height: showResult ? "auto" : 0, opacity: showResult ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden", flexShrink: 0 }}
          >
            <div style={{
              padding: "14px 16px 18px",
              background: "rgba(255,255,255,0.03)",
              borderTop: "1px solid rgba(255,255,255,0.07)",
            }}>
              {/* Score header */}
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: 12,
              }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Wellness Report
                </span>
                <div style={{
                  fontSize: 18, fontWeight: 900,
                  background: "linear-gradient(135deg,#00F5D4,#00BBFF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  93%
                </div>
              </div>

              {/* Metric bars */}
              {METRICS.map((m, i) => {
                const display = m.invert ? 100 - barVals[i] : barVals[i];
                return (
                  <div key={m.label} style={{ marginBottom: i < METRICS.length - 1 ? 8 : 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                      <span style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{m.label}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: m.color }}>{display}%</span>
                    </div>
                    <div style={{ height: 3, borderRadius: 9999, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                      <motion.div
                        style={{ height: "100%", background: m.color, borderRadius: 9999 }}
                        initial={{ width: 0 }}
                        animate={{ width: `${display}%` }}
                        transition={{ duration: 0.9, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Side button */}
        <div style={{
          position: "absolute", right: -3, top: 120,
          width: 4, height: 60, borderRadius: "0 3px 3px 0",
          background: "linear-gradient(180deg, #2a2a2a, #1a1a1a)",
        }} />
        <div style={{
          position: "absolute", left: -3, top: 100,
          width: 4, height: 36, borderRadius: "3px 0 0 3px",
          background: "linear-gradient(180deg, #2a2a2a, #1a1a1a)",
        }} />
        <div style={{
          position: "absolute", left: -3, top: 148,
          width: 4, height: 36, borderRadius: "3px 0 0 3px",
          background: "linear-gradient(180deg, #2a2a2a, #1a1a1a)",
        }} />
      </motion.div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", top: 40, right: -20,
          padding: "8px 14px", borderRadius: 12,
          background: "rgba(0,245,212,0.1)",
          border: "1px solid rgba(0,245,212,0.25)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ fontSize: 10, fontWeight: 700, color: "#00F5D4" }}>⚡ Live Analysis</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>468 landmarks</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{
          position: "absolute", bottom: 80, left: -24,
          padding: "8px 14px", borderRadius: 12,
          background: "rgba(123,97,255,0.1)",
          border: "1px solid rgba(123,97,255,0.25)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ fontSize: 10, fontWeight: 700, color: "#7B61FF" }}>🔒 Private</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>Zero data stored</div>
      </motion.div>
    </div>
  );
}
