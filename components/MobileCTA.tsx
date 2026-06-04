"use client";
import { useEffect, useState } from "react";
import { ScanFace } from "lucide-react";
import { useIsMobile } from "./useMediaQuery";
import { openUpload } from "./useFaceAnalyze";

/* Always-visible "Scan My Face" bar on mobile so users can try instantly —
   no scrolling required. Slides away near the footer to avoid covering it. */
export default function MobileCTA() {
  const isMobile = useIsMobile();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 480;
      setHidden(nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!isMobile) return null;

  return (
    <div
      style={{
        position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 90,
        transform: hidden ? "translateY(130%)" : "translateY(0)",
        transition: "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
        padding: "14px 16px calc(14px + env(safe-area-inset-bottom))",
        background: "linear-gradient(to top, rgba(5,5,5,0.96) 30%, rgba(5,5,5,0.7) 75%, transparent)",
        backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
        pointerEvents: hidden ? "none" : "auto",
      }}
    >
      <button
        onClick={openUpload}
        style={{
          width: "100%",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          padding: "17px", borderRadius: 9999, border: "none", cursor: "pointer",
          background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
          backgroundSize: "200% 200%", animation: "gradient-shift 5s ease infinite",
          color: "#000", fontSize: 16, fontWeight: 800,
          boxShadow: "0 8px 32px rgba(0,245,212,0.4)",
        }}
      >
        <ScanFace size={19} strokeWidth={2.4} />
        Scan My Face — Free
      </button>
      <p style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>
        No signup · Private · Results in 5 seconds
      </p>
    </div>
  );
}
