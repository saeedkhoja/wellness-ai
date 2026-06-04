"use client";
import { useEffect, useRef } from "react";

/* Holographic 3D face wireframe scan.
   A parametric face-depth heightfield rendered as a rotating point-cloud + wireframe
   on a canvas. No 3D libraries — pure projection math, fully self-contained. */

type Stage = 0 | 1 | 2 | 3;

const NU = 30;   // horizontal grid resolution
const NV = 34;   // vertical grid resolution
const U_RANGE = 1.08;
const V_RANGE = 1.28;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// Face depth heightfield. Returns null if outside face mask.
function facePoint(u: number, v: number): [number, number, number] | null {
  const inside = 1 - (u * u) / (1.05 * 1.05) - (v * v) / (1.26 * 1.26);
  if (inside < 0) return null;

  let z = Math.sqrt(inside) * 0.52; // rounded base

  // nose ridge (vertical) + tip
  const noseBand = smoothstep(-0.42, 0.18, v) * (1 - smoothstep(0.18, 0.42, v));
  z += Math.exp(-(u * u) / 0.011) * noseBand * 0.20;
  z += Math.exp(-((u * u) / 0.013 + (v + 0.2) * (v + 0.2) / 0.011)) * 0.11;

  // brow ridge
  z += Math.exp(-((v - 0.3) * (v - 0.3)) / 0.007) * (1 - Math.min(1, (u * u) / 0.55)) * 0.05;

  // eye sockets (dents)
  z -= Math.exp(-(((Math.abs(u) - 0.39) ** 2) / 0.011 + (v - 0.12) ** 2 / 0.013)) * 0.07;

  // mouth dent + lips
  z -= Math.exp(-((u * u) / 0.05 + (v + 0.52) ** 2 / 0.008)) * 0.035;
  z += Math.exp(-((u * u) / 0.045 + (v + 0.47) ** 2 / 0.004)) * 0.02;

  // cheeks
  z += Math.exp(-(((Math.abs(u) - 0.46) ** 2) / 0.02 + (v + 0.05) ** 2 / 0.06)) * 0.03;

  const x = u * 0.82;
  const y = v * 1.02;
  return [x, y, z];
}

interface Pt { x: number; y: number; z: number; vy: number; seed: number; }

export default function FaceScan3D({ stage }: { stage: Stage }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<Stage>(stage);
  const rafRef = useRef<number>(0);

  useEffect(() => { stageRef.current = stage; }, [stage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;

    // Build grid points (model space) + neighbor links
    const grid: (Pt | null)[][] = [];
    for (let j = 0; j < NV; j++) {
      const row: (Pt | null)[] = [];
      const v = (j / (NV - 1)) * 2 * V_RANGE - V_RANGE;
      for (let i = 0; i < NU; i++) {
        const u = (i / (NU - 1)) * 2 * U_RANGE - U_RANGE;
        const p = facePoint(u, v);
        row.push(p ? { x: p[0], y: p[1], z: p[2], vy: v, seed: Math.random() } : null);
      }
      grid.push(row);
    }
    const lines: [Pt, Pt][] = [];
    const dots: Pt[] = [];
    for (let j = 0; j < NV; j++) {
      for (let i = 0; i < NU; i++) {
        const p = grid[j][i];
        if (!p) continue;
        dots.push(p);
        const right = i + 1 < NU ? grid[j][i + 1] : null;
        const down = j + 1 < NV ? grid[j + 1][i] : null;
        if (right) lines.push([p, right]);
        if (down) lines.push([p, down]);
      }
    }

    let dpr = 1, W = 0, H = 0;
    const resize = () => {
      const r = parent.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    let t = 0;
    let angle = 0;
    let scanY = V_RANGE;
    let revealT = 0; // 0..1 assemble progress

    const start = performance.now();
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

    const draw = () => {
      const now = performance.now();
      t = (now - start) / 1000;
      const st = stageRef.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const base = Math.min(W, H) * 0.34;

      // reveal / assemble
      revealT = lerp(revealT, st >= 1 ? 1 : 0.15, 0.06);

      // rotation: oscillate while scanning, settle to front when done
      const targetOsc = st === 3 ? 0 : Math.sin(t * 0.55) * 0.5;
      angle = lerp(angle, targetOsc, 0.08);
      const tilt = -0.12; // slight downward tilt to show brow/nose

      // scan sweep during stage 2
      if (st === 2) {
        scanY = V_RANGE - ((t * 0.9) % 2) * V_RANGE; // top -> bottom loop
      } else if (st === 3) {
        scanY = lerp(scanY, -V_RANGE - 1, 0.1); // park off-screen
      } else {
        scanY = V_RANGE + 1;
      }

      const done = st === 3;
      // color
      const baseCol = done ? [0, 230, 118] : [0, 245, 212];
      const accent2 = done ? [120, 255, 180] : [0, 187, 255];

      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosT = Math.cos(tilt), sinT = Math.sin(tilt);

      const project = (p: Pt) => {
        // assemble: scatter outward when not revealed
        const scatter = (1 - revealT) * (0.6 + p.seed * 0.8);
        let x = p.x * (1 + scatter * 0.4);
        let y = p.y + (p.seed - 0.5) * scatter * 1.2;
        let z = p.z * (1 - scatter * 0.5) - scatter * 0.4;
        // rotate Y
        const xr = x * cosA + z * sinA;
        let zr = -x * sinA + z * cosA;
        // tilt X
        const yr = y * cosT - zr * sinT;
        zr = y * sinT + zr * cosT;
        const persp = 1 + zr * 0.28;
        const sx = cx + xr * base * persp;
        const sy = cy - yr * base * persp;
        return { sx, sy, zr };
      };

      // draw wireframe
      ctx.lineWidth = 0.6;
      for (let k = 0; k < lines.length; k++) {
        const [a, b] = lines[k];
        const pa = project(a), pb = project(b);
        const depth = (pa.zr + pb.zr) * 0.5; // -.. +
        const facing = Math.max(0, Math.min(1, 0.5 + depth * 1.4));
        const alpha = (0.10 + facing * 0.35) * revealT;
        if (alpha <= 0.01) continue;
        ctx.strokeStyle = `rgba(${baseCol[0]},${baseCol[1]},${baseCol[2]},${alpha})`;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // draw points
      for (let k = 0; k < dots.length; k++) {
        const p = dots[k];
        const pr = project(p);
        const facing = Math.max(0, Math.min(1, 0.5 + pr.zr * 1.5));
        const near = st === 2 ? Math.exp(-((p.vy - scanY) ** 2) / 0.01) : 0;
        const r = (0.7 + facing * 1.0 + near * 1.6);
        const a = (0.25 + facing * 0.55) * revealT;
        // scan highlight color
        if (near > 0.25) {
          ctx.fillStyle = `rgba(255,255,255,${Math.min(1, near) * revealT})`;
        } else {
          const mix = facing;
          const cr = Math.round(lerp(accent2[0], baseCol[0], mix));
          const cg = Math.round(lerp(accent2[1], baseCol[1], mix));
          const cb = Math.round(lerp(accent2[2], baseCol[2], mix));
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${a})`;
        }
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // scan plane line
      if (st === 2) {
        const yScreen = cy - (scanY * cosT) * base * (1 + 0 * 0.28);
        const grd = ctx.createLinearGradient(0, yScreen, W, yScreen);
        grd.addColorStop(0, "rgba(0,245,212,0)");
        grd.addColorStop(0.5, "rgba(0,245,212,0.9)");
        grd.addColorStop(1, "rgba(0,245,212,0)");
        ctx.strokeStyle = grd;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(W * 0.08, yScreen);
        ctx.lineTo(W * 0.92, yScreen);
        ctx.stroke();
        // glow
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(0,245,212,0.8)";
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
    />
  );
}
