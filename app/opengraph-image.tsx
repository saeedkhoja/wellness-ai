import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const alt = "Wellness AI — See What Your Face Says About Your Wellbeing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%",
          display: "flex", flexDirection: "column",
          justifyContent: "space-between",
          background: "#06070c",
          padding: 72,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* glow blobs */}
        <div style={{ position: "absolute", top: -120, left: -80, width: 520, height: 520, borderRadius: 9999, background: "radial-gradient(circle, rgba(0,245,212,0.25), transparent 70%)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -160, right: -100, width: 560, height: 560, borderRadius: 9999, background: "radial-gradient(circle, rgba(123,97,255,0.25), transparent 70%)", display: "flex" }} />

        {/* brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 900, color: "#06070c" }}>
            W
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#fff", display: "flex" }}>{SITE_NAME}</div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 40, color: "rgba(255,255,255,0.55)", fontWeight: 600, display: "flex" }}>
            AI-Powered Face Wellness Scan
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, color: "#fff", lineHeight: 1.05, letterSpacing: -2, display: "flex", maxWidth: 980 }}>
            {SITE_TAGLINE}.
          </div>
          <div
            style={{
              fontSize: 44, fontWeight: 900, marginTop: 6, display: "flex",
              background: "linear-gradient(90deg,#00F5D4,#00BBFF,#7B61FF)",
              backgroundClip: "text", color: "transparent",
            }}
          >
            Sleep · Energy · Stress · Skin — in seconds.
          </div>
        </div>

        {/* footer chips */}
        <div style={{ display: "flex", gap: 16 }}>
          {["100% Free", "No Signup", "Private", "Instant"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 22px", borderRadius: 9999, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", fontSize: 26, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>
              <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#00E676", display: "flex" }} />
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
