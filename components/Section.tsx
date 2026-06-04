"use client";
import { ReactNode } from "react";
import { useIsMobile } from "./useMediaQuery";

/** Inner container: max 1200px centered, responsive side padding */
export function Container({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  const isMobile = useIsMobile();
  return (
    <div style={{
      maxWidth: 1200,
      margin: "0 auto",
      padding: isMobile ? "0 20px" : "0 48px",
      position: "relative",
      zIndex: 2,
      width: "100%",
      ...style,
    }}>
      {children}
    </div>
  );
}

/** Section divider line */
export function Divider() {
  return (
    <div style={{
      position: "absolute", top: 0, left: "8%", right: "8%", height: 1,
      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
    }} />
  );
}

/** Section header block */
export function SectionHeader({
  eyebrow, title, titleGradient, subtitle, maxWidth = 520,
}: {
  eyebrow: string;
  title: string;
  titleGradient: string;
  subtitle?: string;
  maxWidth?: number;
}) {
  const isMobile = useIsMobile();
  return (
    <div style={{ textAlign: "center", marginBottom: isMobile ? 48 : 72 }}>
      <p style={{
        fontSize: 11, fontWeight: 600, letterSpacing: "0.18em",
        textTransform: "uppercase", color: "rgba(255,255,255,0.28)",
        marginBottom: 16,
      }}>{eyebrow}</p>
      <h2 style={{
        fontSize: "clamp(28px, 4.5vw, 50px)",
        fontWeight: 800, letterSpacing: "-0.022em",
        color: "#fff", marginBottom: subtitle ? 18 : 0,
        lineHeight: 1.1,
      }}>
        {title}{" "}
        <span style={{
          background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>{titleGradient}</span>
      </h2>
      {subtitle && (
        <p style={{
          fontSize: isMobile ? 15 : 17, color: "rgba(255,255,255,0.45)",
          maxWidth, margin: "0 auto", lineHeight: 1.65,
          paddingInline: isMobile ? 8 : 0,
        }}>{subtitle}</p>
      )}
    </div>
  );
}
