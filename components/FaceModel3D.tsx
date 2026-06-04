"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Stage = 0 | 1 | 2 | 3;

/* ---- Parametric face height-field (same surface, now in real 3D) ---- */
const NU = 26;
const NV = 30;
const U_RANGE = 1.08;
const V_RANGE = 1.28;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
function faceZ(u: number, v: number): number | null {
  const inside = 1 - (u * u) / (1.05 * 1.05) - (v * v) / (1.26 * 1.26);
  if (inside < 0) return null;
  let z = Math.sqrt(inside) * 0.52;
  const noseBand = smoothstep(-0.42, 0.18, v) * (1 - smoothstep(0.18, 0.42, v));
  z += Math.exp(-(u * u) / 0.011) * noseBand * 0.2;
  z += Math.exp(-((u * u) / 0.013 + (v + 0.2) * (v + 0.2) / 0.011)) * 0.11;
  z += Math.exp(-((v - 0.3) * (v - 0.3)) / 0.007) * (1 - Math.min(1, (u * u) / 0.55)) * 0.05;
  z -= Math.exp(-(((Math.abs(u) - 0.39) ** 2) / 0.011 + (v - 0.12) ** 2 / 0.013)) * 0.07;
  z -= Math.exp(-((u * u) / 0.05 + (v + 0.52) ** 2 / 0.008)) * 0.035;
  z += Math.exp(-((u * u) / 0.045 + (v + 0.47) ** 2 / 0.004)) * 0.02;
  z += Math.exp(-(((Math.abs(u) - 0.46) ** 2) / 0.02 + (v + 0.05) ** 2 / 0.06)) * 0.03;
  return z;
}

interface Built {
  positions: Float32Array;
  ys: Float32Array;
  count: number;
  lineGeo: THREE.BufferGeometry;
}

function buildFace(): Built {
  const idx: (number | null)[][] = [];
  const pts: number[] = [];
  const ys: number[] = [];
  let n = 0;
  for (let j = 0; j < NV; j++) {
    const row: (number | null)[] = [];
    const v = (j / (NV - 1)) * 2 * V_RANGE - V_RANGE;
    for (let i = 0; i < NU; i++) {
      const u = (i / (NU - 1)) * 2 * U_RANGE - U_RANGE;
      const z = faceZ(u, v);
      if (z == null) { row.push(null); continue; }
      const x = u * 0.82, y = v * 1.02;
      row.push(n);
      pts.push(x, y, z);
      ys.push(y);
      n++;
    }
    idx.push(row);
  }
  const positions = new Float32Array(pts);
  // wireframe lines
  const linePos: number[] = [];
  const at = (k: number) => [positions[k * 3], positions[k * 3 + 1], positions[k * 3 + 2]] as const;
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      const a = idx[j][i];
      if (a == null) continue;
      const right = i + 1 < NU ? idx[j][i + 1] : null;
      const down = j + 1 < NV ? idx[j + 1][i] : null;
      if (right != null) { const A = at(a), B = at(right); linePos.push(...A, ...B); }
      if (down != null) { const A = at(a), B = at(down); linePos.push(...A, ...B); }
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
  return { positions, ys: new Float32Array(ys), count: n, lineGeo };
}

function FaceCloud({ stageRef }: { stageRef: React.MutableRefObject<Stage> }) {
  const group = useRef<THREE.Group>(null);
  const ptsRef = useRef<THREE.Points>(null);
  const scanRef = useRef<THREE.Mesh>(null);
  const built = useMemo(buildFace, []);

  // colors attribute for per-point scan highlight
  const colors = useMemo(() => new Float32Array(built.count * 3), [built.count]);
  const pointGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(built.positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [built.positions, colors]);

  const cyan = useMemo(() => new THREE.Color("#00F5D4"), []);
  const blue = useMemo(() => new THREE.Color("#00BBFF"), []);
  const green = useMemo(() => new THREE.Color("#00E676"), []);
  const white = useMemo(() => new THREE.Color("#ffffff"), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  const scanYRef = useRef(2);
  const revealRef = useRef(0);

  useFrame((state, delta) => {
    const st = stageRef.current;
    const t = state.clock.elapsedTime;

    // reveal
    revealRef.current += ((st >= 1 ? 1 : 0.12) - revealRef.current) * Math.min(1, delta * 3);

    // rotation
    if (group.current) {
      const targetY = st === 3 ? 0 : Math.sin(t * 0.5) * 0.45 + state.pointer.x * 0.35;
      const targetX = st === 3 ? 0 : -0.06 + state.pointer.y * -0.2;
      group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.5);
      group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.5);
      const s = 0.5 + revealRef.current * 0.5;
      group.current.scale.setScalar(s * 1.15);
    }

    // scan sweep
    if (st === 2) scanYRef.current = V_RANGE - ((t * 0.9) % 2) * V_RANGE;
    else if (st === 3) scanYRef.current += (-2.5 - scanYRef.current) * Math.min(1, delta * 4);
    else scanYRef.current = 2.5;

    if (scanRef.current) {
      scanRef.current.position.y = scanYRef.current;
      (scanRef.current.material as THREE.MeshBasicMaterial).opacity = st === 2 ? 0.9 : 0;
    }

    // per-point colors (depth tint + scan highlight + done=green)
    const done = st === 3;
    for (let k = 0; k < built.count; k++) {
      const y = built.ys[k];
      const near = st === 2 ? Math.exp(-((y - scanYRef.current) ** 2) / 0.012) : 0;
      if (done) tmp.copy(green);
      else tmp.copy(cyan).lerp(blue, (y + V_RANGE) / (2 * V_RANGE) * 0.6);
      if (near > 0.2) tmp.lerp(white, Math.min(1, near));
      colors[k * 3] = tmp.r; colors[k * 3 + 1] = tmp.g; colors[k * 3 + 2] = tmp.b;
    }
    pointGeo.attributes.color.needsUpdate = true;

    // material updates
    if (ptsRef.current) {
      const m = ptsRef.current.material as THREE.PointsMaterial;
      m.opacity = 0.35 + revealRef.current * 0.55;
      m.size = 0.022 + (st === 2 ? 0.004 : 0);
    }
  });

  return (
    <group ref={group}>
      {/* wireframe */}
      <lineSegments geometry={built.lineGeo}>
        <lineBasicMaterial
          color={stageRef.current === 3 ? "#00E676" : "#00F5D4"}
          transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </lineSegments>
      {/* points */}
      <points ref={ptsRef} geometry={pointGeo}>
        <pointsMaterial
          vertexColors size={0.022} transparent opacity={0.8}
          sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </points>
      {/* scan plane */}
      <mesh ref={scanRef} position={[0, 2, 0]}>
        <planeGeometry args={[2.2, 0.05]} />
        <meshBasicMaterial color="#00F5D4" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function FaceModel3D({ stage }: { stage: Stage }) {
  const stageRef = useRef<Stage>(stage);
  stageRef.current = stage;
  return (
    <Canvas
      camera={{ position: [0, 0, 3.0], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <FaceCloud stageRef={stageRef} />
    </Canvas>
  );
}
