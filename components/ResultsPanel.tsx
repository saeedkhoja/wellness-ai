"use client";
import { motion } from "framer-motion";
import { Moon, Zap, Brain, Eye, Sparkles, Heart, RefreshCw, Share2 } from "lucide-react";
import { useIsMobile } from "./useMediaQuery";
import { shareResult } from "./shareResult";
import { useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ApiResult = Record<string, any>;

/* ─── Normalize whatever the API returns ─── */
interface Scores {
  overall:   number;
  sleep:     number;
  energy:    number;
  stress:    number;
  skin:      number;
  darkEyes:  number;
}

function normalize(data: ApiResult): Scores {
  const n = (v: unknown) => {
    const num = typeof v === "number" ? v : parseFloat(String(v ?? 0));
    return isNaN(num) ? 0 : Math.max(0, Math.min(100, Math.round(num)));
  };

  // The Calora API nests its scores inside `content`.
  // Shape: { content: { healthPercent, rashes, darkEyes, energy, stress, sleep } }
  const c = (data.content ?? data) as ApiResult;

  return {
    overall:  n(c.healthPercent ?? c.overallWellnessScore ?? c.overall ?? 0),
    sleep:    n(c.sleep         ?? c.sleepScore           ?? c.sleepQuality  ?? 0),
    energy:   n(c.energy        ?? c.energyScore          ?? c.energyLevel   ?? 0),
    stress:   n(c.stress        ?? c.stressScore          ?? c.stressLevel   ?? 0),
    // "rashes" is the skin / complexion metric returned by the API
    skin:     n(c.rashes        ?? c.skin                 ?? c.skinScore     ?? 0),
    darkEyes: n(c.darkEyes      ?? c.darkEyeScore         ?? c.darkCircles   ?? 0),
  };
}

const METRICS = [
  { key: "sleep",    label: "Sleep Quality",     icon: Moon,     color: "#00BBFF", invert: false },
  { key: "energy",   label: "Energy Level",      icon: Zap,      color: "#00F5D4", invert: false },
  { key: "stress",   label: "Stress Level",      icon: Brain,    color: "#00E676", invert: true  },
  { key: "skin",     label: "Skin Condition",    icon: Sparkles, color: "#7B61FF", invert: false },
  { key: "darkEyes", label: "Dark Circles",      icon: Eye,      color: "#FFC857", invert: true  },
] as const;

function getLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 55) return "Moderate";
  if (score >= 35) return "Fair";
  return "Needs Attention";
}

function getLabelColor(score: number): string {
  if (score >= 75) return "#00E676";
  if (score >= 50) return "#00BBFF";
  if (score >= 30) return "#FFC857";
  return "#FF6B6B";
}

/* ─── Ring SVG ─── */
function Ring({ value, color, size = 100 }: { value: number; color: string; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
      <motion.circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={6} strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: c - (value / 100) * c }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
      />
    </svg>
  );
}

export default function ResultsPanel({
  result,
  preview,
  onReset,
}: {
  result: ApiResult;
  preview: string | null;
  onReset: () => void;
}) {
  const s = normalize(result);
  const overallLabel = getLabel(s.overall);
  const overallColor = getLabelColor(s.overall);
  const isMobile = useIsMobile();
  const [shareState, setShareState] = useState<"idle" | "working" | "shared" | "downloaded">("idle");

  const metricValues = METRICS.map(m => ({
    label: m.label,
    value: m.invert ? 100 - s[m.key] : s[m.key],
    color: m.color,
  }));

  const handleShare = async () => {
    setShareState("working");
    const res = await shareResult({
      overall: s.overall,
      label: overallLabel,
      color: overallColor,
      metrics: metricValues,
      photoUrl: preview,
    });
    setShareState(res === "downloaded" ? "downloaded" : "shared");
    setTimeout(() => setShareState("idle"), 2600);
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      {/* ─── Header card ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 24,
          padding: isMobile ? "24px 20px" : "32px 36px",
          marginBottom: 14,
          position: "relative",
          overflow: "hidden",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
        }}
      >
        {/* Gradient top accent */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent, ${overallColor}90, #00BBFF80, transparent)`,
        }} />

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 16 : 28,
          flexDirection: isMobile ? "column" : "row",
          textAlign: isMobile ? "center" : "left",
        }}>
          {/* Photo */}
          {preview && (
            <div style={{ position: "relative", flexShrink: 0, order: isMobile ? 1 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview} alt="Analyzed selfie"
                style={{
                  width: isMobile ? 76 : 88, height: isMobile ? 76 : 88,
                  borderRadius: 16,
                  objectFit: "cover",
                  border: `2px solid ${overallColor}40`,
                  display: "block",
                }}
              />
              <div style={{
                position: "absolute", bottom: -6, right: -6,
                width: 24, height: 24, borderRadius: "50%",
                background: overallColor,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: `0 0 12px ${overallColor}80`,
              }}>
                <Heart size={12} color="#000" />
              </div>
            </div>
          )}

          {/* Score + ring row on mobile */}
          <div style={{
            display: "flex", alignItems: "center", gap: isMobile ? 18 : 28,
            order: isMobile ? 2 : 0, flex: 1, minWidth: 0,
            width: isMobile ? "100%" : undefined,
            justifyContent: isMobile ? "center" : "space-between",
          }}>
            {/* Score */}
            <div style={{ minWidth: 0, textAlign: isMobile ? "left" : "left" }}>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 6, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
                Wellness Score
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <motion.span
                  style={{ fontSize: isMobile ? 52 : 64, fontWeight: 900, lineHeight: 1, color: overallColor }}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, type: "spring", delay: 0.1 }}
                >
                  {s.overall}
                </motion.span>
                <span style={{ fontSize: 22, color: "rgba(255,255,255,0.3)", fontWeight: 700 }}>/100</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <span style={{
                  fontSize: 12, fontWeight: 600,
                  padding: "3px 10px", borderRadius: 9999,
                  background: `${overallColor}18`,
                  border: `1px solid ${overallColor}35`,
                  color: overallColor,
                }}>
                  {overallLabel}
                </span>
              </div>
            </div>

            {/* Overall ring */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <Ring value={s.overall} color={overallColor} size={isMobile ? 92 : 110} />
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>TOTAL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Score bar */}
        <div style={{ marginTop: 24 }}>
          <div style={{ height: 6, borderRadius: 9999, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <motion.div
              style={{ height: "100%", background: `linear-gradient(90deg, ${overallColor}, #00BBFF)`, borderRadius: 9999 }}
              initial={{ width: 0 }}
              animate={{ width: `${s.overall}%` }}
              transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>0</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>100</span>
          </div>
        </div>
      </motion.div>

      {/* ─── Metric cards ─── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fill, minmax(160px, 1fr))",
        gap: isMobile ? 10 : 12,
        marginBottom: 16,
      }}>
        {METRICS.map((m, i) => {
          const rawVal = s[m.key];
          const display = m.invert ? 100 - rawVal : rawVal;
          return (
            <motion.div
              key={m.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 18,
                padding: isMobile ? "14px 10px" : "20px 16px",
                textAlign: "center",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: `linear-gradient(90deg, transparent, ${m.color}60, transparent)`,
              }} />

              {/* Ring */}
              <div style={{ position: "relative", display: "inline-block", marginBottom: isMobile ? 6 : 10 }}>
                <Ring value={display} color={m.color} size={isMobile ? 58 : 72} />
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <m.icon size={isMobile ? 15 : 18} color={m.color} />
                </div>
              </div>

              <div style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, color: m.color, marginBottom: 2 }}>
                {display}%
              </div>
              <div style={{ fontSize: isMobile ? 11 : 12, color: "rgba(255,255,255,0.5)", fontWeight: 500, marginBottom: isMobile ? 4 : 6 }}>
                {m.label}
              </div>
              <div style={{
                fontSize: 10, fontWeight: 600,
                color: getLabelColor(display),
                padding: "2px 8px", borderRadius: 9999,
                background: `${getLabelColor(display)}12`,
                display: "inline-block",
              }}>
                {getLabel(display)}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ─── Raw data accordion (if unusual fields) ─── */}
      {result.raw && (
        <motion.details
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: "12px 16px",
            marginBottom: 16,
            cursor: "pointer",
          }}
        >
          <summary style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", userSelect: "none" }}>
            Raw API response
          </summary>
          <pre style={{
            marginTop: 12, fontSize: 12,
            color: "rgba(255,255,255,0.6)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            fontFamily: "ui-monospace, monospace",
          }}>
            {result.raw}
          </pre>
        </motion.details>
      )}

      {/* ─── Actions ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
      >
        <button
          onClick={onReset}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "12px 28px", borderRadius: 9999,
            background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
            color: "#000", fontSize: 14, fontWeight: 700,
            border: "none", cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,245,212,0.4)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          <RefreshCw size={15} />
          Analyze Another Photo
        </button>
        <button
          onClick={handleShare}
          disabled={shareState === "working"}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "12px 24px", borderRadius: 9999,
            background: shareState === "shared" || shareState === "downloaded" ? "rgba(0,230,118,0.12)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${shareState === "shared" || shareState === "downloaded" ? "rgba(0,230,118,0.4)" : "rgba(255,255,255,0.12)"}`,
            color: shareState === "shared" || shareState === "downloaded" ? "#00E676" : "rgba(255,255,255,0.7)",
            fontSize: 14, fontWeight: 500,
            cursor: shareState === "working" ? "wait" : "pointer",
            transition: "all 0.2s",
          }}
        >
          <Share2 size={15} />
          {shareState === "working" ? "Preparing…"
            : shareState === "shared" ? "Shared!"
            : shareState === "downloaded" ? "Saved image ✓"
            : "Share Results"}
        </button>
      </motion.div>
    </div>
  );
}
