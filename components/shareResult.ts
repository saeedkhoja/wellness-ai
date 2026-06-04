/* Generates a polished, single-screen wellness result card (PNG) and shares it
   via the Web Share API (with image file on mobile), falling back to download. */

import { SITE_URL } from "@/lib/site";

const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");

export interface ShareMetric { label: string; value: number; color: string; }
export interface ShareParams {
  overall: number;
  label: string;
  color: string;
  metrics: ShareMetric[];
  photoUrl?: string | null;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
}

export async function buildResultCard(p: ShareParams): Promise<Blob | null> {
  const W = 1080, H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  try { await (document as Document & { fonts?: FontFaceSet }).fonts?.load("800 120px Inter"); } catch {}

  // ---- Background ----
  ctx.fillStyle = "#07090e";
  ctx.fillRect(0, 0, W, H);
  const glow1 = ctx.createRadialGradient(180, 200, 0, 180, 200, 700);
  glow1.addColorStop(0, "rgba(0,245,212,0.18)"); glow1.addColorStop(1, "rgba(0,245,212,0)");
  ctx.fillStyle = glow1; ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(W - 120, H - 200, 0, W - 120, H - 200, 800);
  glow2.addColorStop(0, "rgba(123,97,255,0.16)"); glow2.addColorStop(1, "rgba(123,97,255,0)");
  ctx.fillStyle = glow2; ctx.fillRect(0, 0, W, H);

  const M = 80;
  const fontStack = "Inter, -apple-system, system-ui, sans-serif";

  // ---- Brand ----
  ctx.save();
  const lg = ctx.createLinearGradient(M, 84, M + 44, 128);
  lg.addColorStop(0, "#00F5D4"); lg.addColorStop(0.5, "#00BBFF"); lg.addColorStop(1, "#7B61FF");
  ctx.fillStyle = lg; roundRect(ctx, M, 84, 46, 46, 13); ctx.fill();
  ctx.fillStyle = "#000"; ctx.font = `900 26px ${fontStack}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
  ctx.fillText("W", M + 23, 108);
  ctx.restore();
  ctx.fillStyle = "#fff"; ctx.font = `800 30px ${fontStack}`; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText("Wellness AI", M + 60, 108);

  // ---- Photo (top-right rounded) ----
  if (p.photoUrl) {
    const img = await loadImage(p.photoUrl);
    if (img) {
      const ps = 150, px = W - M - ps, py = 60;
      ctx.save(); roundRect(ctx, px, py, ps, ps, 28); ctx.clip();
      const ar = img.width / img.height; let sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (ar > 1) { sw = img.height; sx = (img.width - sw) / 2; } else { sh = img.width; sy = (img.height - sh) / 2; }
      ctx.drawImage(img, sx, sy, sw, sh, px, py, ps, ps);
      ctx.restore();
      ctx.strokeStyle = p.color + "66"; ctx.lineWidth = 4; roundRect(ctx, px, py, ps, ps, 28); ctx.stroke();
    }
  }

  // ---- Overall score ----
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.font = `600 30px ${fontStack}`;
  ctx.fillText("OVERALL WELLNESS SCORE", M, 300);

  ctx.fillStyle = p.color; ctx.font = `900 250px ${fontStack}`; ctx.textBaseline = "alphabetic";
  ctx.fillText(String(p.overall), M, 540);
  const numW = ctx.measureText(String(p.overall)).width;
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.font = `800 60px ${fontStack}`;
  ctx.fillText("/100", M + numW + 20, 540);

  // label pill
  ctx.font = `700 32px ${fontStack}`;
  const pillText = p.label.toUpperCase();
  const ptw = ctx.measureText(pillText).width;
  ctx.fillStyle = p.color + "26"; roundRect(ctx, M, 580, ptw + 56, 60, 30); ctx.fill();
  ctx.fillStyle = p.color; ctx.textBaseline = "middle"; ctx.fillText(pillText, M + 28, 612);

  // ---- Score ring (right) ----
  const rcx = W - M - 110, rcy = 470, rr = 96;
  ctx.lineWidth = 18; ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath(); ctx.arc(rcx, rcy, rr, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = p.color;
  ctx.beginPath(); ctx.arc(rcx, rcy, rr, -Math.PI / 2, -Math.PI / 2 + (p.overall / 100) * Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.font = `600 24px ${fontStack}`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TOTAL", rcx, rcy);
  ctx.textAlign = "left";

  // ---- Metrics ----
  let y = 760;
  const barX = M, barW = W - M * 2;
  for (const m of p.metrics) {
    ctx.fillStyle = "#fff"; ctx.font = `600 34px ${fontStack}`; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
    ctx.fillText(m.label, barX, y);
    ctx.fillStyle = m.color; ctx.font = `800 38px ${fontStack}`; ctx.textAlign = "right";
    ctx.fillText(m.value + "%", barX + barW, y);
    ctx.textAlign = "left";
    // bar
    ctx.fillStyle = "rgba(255,255,255,0.08)"; roundRect(ctx, barX, y + 18, barW, 14, 7); ctx.fill();
    const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    grad.addColorStop(0, m.color); grad.addColorStop(1, m.color);
    ctx.fillStyle = m.color; roundRect(ctx, barX, y + 18, Math.max(14, barW * m.value / 100), 14, 7); ctx.fill();
    y += 102;
  }

  // ---- Footer ----
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.font = `500 28px ${fontStack}`; ctx.textBaseline = "middle";
  ctx.fillText("Analyze your face for free", M, H - 70);
  ctx.fillStyle = p.color; ctx.font = `700 28px ${fontStack}`; ctx.textAlign = "right";
  ctx.fillText(SITE_HOST, W - M, H - 70);

  return new Promise((res) => canvas.toBlob((b) => res(b), "image/png", 0.95));
}

export async function shareResult(p: ShareParams): Promise<"shared" | "downloaded" | "failed"> {
  try {
    const blob = await buildResultCard(p);
    if (!blob) return "failed";
    const file = new File([blob], "wellness-result.png", { type: "image/png" });
    const text = `My Wellness AI Score: ${p.overall}/100 (${p.label}) — analyze yours free at ${SITE_HOST}`;

    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare && nav.canShare({ files: [file] })) {
      await nav.share({ files: [file], title: "My Wellness Score", text });
      return "shared";
    }
    // Fallback: download the image
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "wellness-result.png";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    try { await navigator.clipboard?.writeText(text); } catch {}
    return "downloaded";
  } catch (e) {
    // user cancelled share = AbortError → treat as ok
    if (e instanceof Error && e.name === "AbortError") return "shared";
    return "failed";
  }
}
