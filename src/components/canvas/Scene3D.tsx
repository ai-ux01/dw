"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Aligned with Hero gradients: teal/emerald accents + violet wash (#20015e / #241442). */
const HUD_CYAN = "#2dd4bf";
const HUD_DIM = "#5e7a8f";
const HUD_BRIGHT = "#ccfbf1";
const HUD_BRIGHT_COLOR = new THREE.Color(HUD_BRIGHT);

const SHAPE_PALETTE = [
  "#5eead4",
  "#6ee7b7",
  "#2dd4bf",
  "#a78bfa",
  "#99f6e4",
].map((hex) => new THREE.Color(hex));

const FLASH_TINT = new THREE.Color("#e9d5ff");

const LOOK_AT = new THREE.Vector3(1.38, 0.35, 0);
/** Longer period + gentle ramp = slow, readable transitions between shapes */
const MORPH_PERIOD = 8.75;

function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/** Single ease across most of the cycle (no “snap” in the middle). */
function morphBlendU(u: number) {
  const w = Math.min(1, Math.max(0, (u - 0.05) / 0.9));
  return smoothstep(w);
}

function easeInOutCubic(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function makeDotSpriteTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 28);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.22, "rgba(255,255,255,0.92)");
  g.addColorStop(0.5, "rgba(255,255,255,0.28)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Even scatter on a sphere (Fibonacci lattice). */
function fibonacciShell(
  count: number,
  radius: number,
  radialJitter: number,
  rng: () => number,
): Float32Array {
  const out = new Float32Array(count * 3);
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const th = phi * i;
    const x = Math.cos(th) * rr;
    const z = Math.sin(th) * rr;
    const j = 1 + (rng() - 0.5) * radialJitter;
    const nx = (rng() - 0.5) * 0.06 * radialJitter;
    const ny = (rng() - 0.5) * 0.06 * radialJitter;
    const nz = (rng() - 0.5) * 0.06 * radialJitter;
    out[i * 3] = x * radius * j + nx;
    out[i * 3 + 1] = y * radius * j + ny;
    out[i * 3 + 2] = z * radius * j + nz;
  }
  return out;
}

/** Dotted ring in a plane rotated by `euler`. */
function dottedRing(
  dots: number,
  radius: number,
  euler: THREE.Euler,
  arcStart: number,
  arcLength: number,
  jitter: number,
  rng: () => number,
): Float32Array {
  const out = new Float32Array(dots * 3);
  const q = new THREE.Quaternion().setFromEuler(euler);
  const v = new THREE.Vector3();
  for (let i = 0; i < dots; i++) {
    const t = arcStart + (i / Math.max(1, dots - 1)) * arcLength;
    v.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
    v.applyQuaternion(q);
    v.x += (rng() - 0.5) * jitter;
    v.y += (rng() - 0.5) * jitter;
    v.z += (rng() - 0.5) * jitter;
    out[i * 3] = v.x;
    out[i * 3 + 1] = v.y;
    out[i * 3 + 2] = v.z;
  }
  return out;
}

function mergePositions(chunks: Float32Array[]): Float32Array {
  let n = 0;
  for (const c of chunks) n += c.length;
  const out = new Float32Array(n);
  let o = 0;
  for (const c of chunks) {
    out.set(c, o);
    o += c.length;
  }
  return out;
}

function fibonacciEllipsoid(
  count: number,
  rx: number,
  ry: number,
  rz: number,
  jitter: number,
  rng: () => number,
): Float32Array {
  const out = new Float32Array(count * 3);
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const rr = Math.sqrt(Math.max(0, 1 - y * y));
    const th = phi * i;
    const x = Math.cos(th) * rr;
    const z = Math.sin(th) * rr;
    const j = 1 + (rng() - 0.5) * jitter;
    const nx = (rng() - 0.5) * 0.055 * jitter;
    const ny = (rng() - 0.5) * 0.055 * jitter;
    const nz = (rng() - 0.5) * 0.055 * jitter;
    out[i * 3] = x * rx * j + nx;
    out[i * 3 + 1] = y * ry * j + ny;
    out[i * 3 + 2] = z * rz * j + nz;
  }
  return out;
}

function sampleTorusKnotPoints(
  count: number,
  radius: number,
  tube: number,
  p: number,
  q: number,
  scale: number,
  jitter: number,
  rng: () => number,
): Float32Array {
  const geo = new THREE.TorusKnotGeometry(radius, tube, 168, 18, p, q);
  const pos = geo.attributes.position.array as Float32Array;
  const nv = pos.length / 3;
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const j = (i * 9973 + (i % 97) * 31) % nv;
    const k = j * 3;
    out[i * 3] = pos[k] * scale + (rng() - 0.5) * jitter;
    out[i * 3 + 1] = pos[k + 1] * scale + (rng() - 0.5) * jitter;
    out[i * 3 + 2] = pos[k + 2] * scale + (rng() - 0.5) * jitter;
  }
  geo.dispose();
  return out;
}

/** Fixed 372-point HUD rings (Jarvis orbit lines). */
function hudRings(rng: () => number, radiusScale = 1, eulerShift = 0): Float32Array {
  const e = eulerShift;
  return mergePositions([
    dottedRing(96, 1.14 * radiusScale, new THREE.Euler(0.12 + e, 0.45, 0.08), 0, Math.PI * 1.85, 0.04, rng),
    dottedRing(72, 1.02 * radiusScale, new THREE.Euler(1.1 + e, 0.25, -0.35), 0.2, Math.PI * 1.6, 0.045, rng),
    dottedRing(88, 1.2 * radiusScale, new THREE.Euler(-0.35, 0.95 + e, 0.22), 0, Math.PI * 2, 0.035, rng),
    dottedRing(64, 0.96 * radiusScale, new THREE.Euler(0.55, -0.65, 0.4 + e), 0.5, Math.PI * 1.4, 0.05, rng),
    dottedRing(52, 1.06 * radiusScale, new THREE.Euler(1.55, 2.1, 0.15 + e), 0, Math.PI * 1.25, 0.04, rng),
  ]);
}

type ShapePack = {
  shell: Float32Array;
  inner: Float32Array;
  nodes: Float32Array;
  rings: Float32Array;
};

function setPositionAttribute(geo: THREE.BufferGeometry, data: Float32Array) {
  const prev = geo.getAttribute("position") as THREE.BufferAttribute | undefined;
  if (prev && prev.array.length === data.length) {
    (prev.array as Float32Array).set(data);
    prev.needsUpdate = true;
  } else {
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(data), 3));
  }
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function SceneParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const { camera } = useThree();
  const cameraBase = useRef<THREE.Vector3 | null>(null);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion.current) return;

    const norm = (e: PointerEvent) => ({
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
    });

    const onMove = (e: PointerEvent) => {
      const n = norm(e);
      target.current.x = n.x;
      target.current.y = n.y;
    };

    const reset = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointercancel", reset);
    document.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointercancel", reset);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);

  useFrame((_, dt) => {
    if (!cameraBase.current) {
      cameraBase.current = camera.position.clone();
    }

    const t = Math.min(dt * 5.5, 1);
    smooth.current.x += (target.current.x - smooth.current.x) * t;
    smooth.current.y += (target.current.y - smooth.current.y) * t;

    const rotY = smooth.current.x * 0.2;
    const rotX = -smooth.current.y * 0.12;
    if (groupRef.current) {
      groupRef.current.rotation.y = rotY;
      groupRef.current.rotation.x = rotX;
    }

    const base = cameraBase.current;
    if (!reduceMotion.current && base) {
      camera.position.x = base.x + smooth.current.x * 0.52;
      camera.position.y = base.y - smooth.current.y * 0.38;
      camera.position.z = base.z;
      camera.lookAt(LOOK_AT);
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

function JarvisShapeShifter({ speed = 0.19 }: { speed?: number }) {
  const g = useRef<THREE.Group>(null);
  const pulse = useRef(0);
  const time = useRef(0);
  const lastCycle = useRef(-1);
  const yawBurst = useRef(0);
  const lerpColor = useRef(new THREE.Color());
  const pixelRatio = useThree((s) => s.viewport.dpr);

  const shellFromGrp = useRef<THREE.Group>(null);
  const shellToGrp = useRef<THREE.Group>(null);
  const innerFromGrp = useRef<THREE.Group>(null);
  const innerToGrp = useRef<THREE.Group>(null);
  const ringFromGrp = useRef<THREE.Group>(null);
  const ringToGrp = useRef<THREE.Group>(null);
  const nodeFromGrp = useRef<THREE.Group>(null);
  const nodeToGrp = useRef<THREE.Group>(null);

  const shellFromGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const shellToGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const innerFromGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const innerToGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const ringFromGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const ringToGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const nodeFromGeo = useMemo(() => new THREE.BufferGeometry(), []);
  const nodeToGeo = useMemo(() => new THREE.BufferGeometry(), []);

  const shellFromMat = useRef<THREE.PointsMaterial>(null);
  const shellToMat = useRef<THREE.PointsMaterial>(null);
  const innerFromMat = useRef<THREE.PointsMaterial>(null);
  const innerToMat = useRef<THREE.PointsMaterial>(null);
  const ringFromMat = useRef<THREE.PointsMaterial>(null);
  const ringToMat = useRef<THREE.PointsMaterial>(null);
  const nodeFromMat = useRef<THREE.PointsMaterial>(null);
  const nodeToMat = useRef<THREE.PointsMaterial>(null);

  const { dotMap, shapes } = useMemo(() => {
    if (typeof document === "undefined") {
      return { dotMap: null as THREE.CanvasTexture | null, shapes: [] as ShapePack[] };
    }

    const tex = makeDotSpriteTexture();
    const packs: ShapePack[] = [];

    let rng = mulberry32(42);
    packs.push({
      shell: fibonacciShell(920, 1.09, 0.22, rng),
      inner: fibonacciShell(340, 0.74, 0.14, rng),
      nodes: fibonacciShell(48, 1.16, 0.08, rng),
      rings: hudRings(rng),
    });

    rng = mulberry32(101);
    packs.push({
      shell: fibonacciEllipsoid(920, 1.24, 0.92, 1.14, 0.2, rng),
      inner: fibonacciEllipsoid(340, 0.58, 0.66, 0.54, 0.14, rng),
      nodes: fibonacciEllipsoid(48, 0.72, 0.58, 0.68, 0.1, rng),
      rings: hudRings(rng, 1.03, 0.18),
    });

    rng = mulberry32(233);
    packs.push({
      shell: sampleTorusKnotPoints(920, 0.74, 0.21, 3, 5, 1.18, 0.095, rng),
      inner: sampleTorusKnotPoints(340, 0.52, 0.16, 2, 3, 1.05, 0.07, rng),
      nodes: sampleTorusKnotPoints(48, 0.62, 0.14, 3, 4, 1.12, 0.05, rng),
      rings: hudRings(rng, 1.06, 0.42),
    });

    rng = mulberry32(307);
    packs.push({
      shell: fibonacciEllipsoid(920, 0.94, 1.22, 0.94, 0.22, rng),
      inner: fibonacciShell(340, 0.62, 0.16, rng),
      nodes: fibonacciShell(48, 1.08, 0.09, rng),
      rings: hudRings(rng, 0.96, -0.22),
    });

    rng = mulberry32(419);
    packs.push({
      shell: fibonacciEllipsoid(920, 1.32, 0.76, 1.26, 0.24, rng),
      inner: fibonacciEllipsoid(340, 0.72, 0.48, 0.68, 0.15, rng),
      nodes: fibonacciShell(48, 1.22, 0.11, rng),
      rings: hudRings(rng, 1.1, 0.55),
    });

    return { dotMap: tex, shapes: packs };
  }, []);

  useEffect(
    () => () => {
      dotMap?.dispose();
      shellFromGeo.dispose();
      shellToGeo.dispose();
      innerFromGeo.dispose();
      innerToGeo.dispose();
      ringFromGeo.dispose();
      ringToGeo.dispose();
      nodeFromGeo.dispose();
      nodeToGeo.dispose();
    },
    [
      dotMap,
      shellFromGeo,
      shellToGeo,
      innerFromGeo,
      innerToGeo,
      ringFromGeo,
      ringToGeo,
      nodeFromGeo,
      nodeToGeo,
    ],
  );

  const n = shapes.length;

  useLayoutEffect(() => {
    if (n === 0) return;
    const fromIdx = 0;
    const toIdx = 1 % n;
    const A = shapes[fromIdx];
    const B = shapes[toIdx];
    setPositionAttribute(shellFromGeo, A.shell);
    setPositionAttribute(shellToGeo, B.shell);
    setPositionAttribute(innerFromGeo, A.inner);
    setPositionAttribute(innerToGeo, B.inner);
    setPositionAttribute(ringFromGeo, A.rings);
    setPositionAttribute(ringToGeo, B.rings);
    setPositionAttribute(nodeFromGeo, A.nodes);
    setPositionAttribute(nodeToGeo, B.nodes);
    lastCycle.current = -1;
  }, [n, shapes, shellFromGeo, shellToGeo, innerFromGeo, innerToGeo, ringFromGeo, ringToGeo, nodeFromGeo, nodeToGeo]);

  useFrame(({ clock }, dt) => {
    pulse.current += dt;
    time.current += dt;
    yawBurst.current *= Math.exp(-dt * 4.6);

    if (g.current) {
      const spin = 1 + yawBurst.current;
      g.current.rotation.y += dt * speed * spin;
      g.current.rotation.x = Math.sin(g.current.rotation.y * 0.35) * 0.08;
      const breathe = 1 + Math.sin(pulse.current * 1.05) * 0.028;
      g.current.scale.setScalar(breathe);
    }

    if (n === 0) return;

    const cycle = Math.floor(time.current / MORPH_PERIOD);
    const u = (time.current % MORPH_PERIOD) / MORPH_PERIOD;
    const blend = morphBlendU(u);
    const blendSoft = easeInOutCubic(blend);
    const crossPulse = Math.sin(blend * Math.PI);
    const opBoost = 1 + 0.14 * crossPulse;

    const fromIdx = cycle % n;
    const toIdx = (cycle + 1) % n;

    if (cycle !== lastCycle.current) {
      lastCycle.current = cycle;
      yawBurst.current = 1.55;
      const A = shapes[fromIdx];
      const B = shapes[toIdx];
      setPositionAttribute(shellFromGeo, A.shell);
      setPositionAttribute(shellToGeo, B.shell);
      setPositionAttribute(innerFromGeo, A.inner);
      setPositionAttribute(innerToGeo, B.inner);
      setPositionAttribute(ringFromGeo, A.rings);
      setPositionAttribute(ringToGeo, B.rings);
      setPositionAttribute(nodeFromGeo, A.nodes);
      setPositionAttribute(nodeToGeo, B.nodes);
    }

    const opA = Math.min(1, (1 - blend) * 0.94 * opBoost);
    const opB = Math.min(1, blend * 0.96 * opBoost);

    const scA = 1 - 0.42 * blendSoft;
    const scB = 0.52 + 0.48 * blendSoft + 0.12 * crossPulse;

    const cFrom = SHAPE_PALETTE[fromIdx % SHAPE_PALETTE.length];
    const cTo = SHAPE_PALETTE[toIdx % SHAPE_PALETTE.length];
    lerpColor.current.lerpColors(cFrom, cTo, blendSoft);
    lerpColor.current.lerp(FLASH_TINT, crossPulse * 0.26);

    const tw = clock.elapsedTime;
    const shimmer = 0.035 * Math.sin(tw * 2.2);

    if (shellFromMat.current) {
      shellFromMat.current.opacity = Math.min(1, opA * 0.92 + shimmer);
      shellFromMat.current.color.copy(lerpColor.current);
    }
    if (shellToMat.current) {
      shellToMat.current.opacity = Math.min(1, opB * 0.94 + shimmer);
      shellToMat.current.color.copy(lerpColor.current);
    }
    if (innerFromMat.current) {
      innerFromMat.current.opacity = Math.min(1, opA * 0.74 + shimmer * 0.45);
      innerFromMat.current.color.copy(lerpColor.current).multiplyScalar(0.72);
    }
    if (innerToMat.current) {
      innerToMat.current.opacity = Math.min(1, opB * 0.76 + shimmer * 0.45);
      innerToMat.current.color.copy(lerpColor.current).multiplyScalar(0.72);
    }
    if (ringFromMat.current) {
      ringFromMat.current.opacity = Math.min(1, opA * 0.84);
      ringFromMat.current.color.copy(lerpColor.current);
    }
    if (ringToMat.current) {
      ringToMat.current.opacity = Math.min(1, opB * 0.86);
      ringToMat.current.color.copy(lerpColor.current);
    }
    if (nodeFromMat.current) {
      nodeFromMat.current.opacity = Math.min(1, opA * 0.98);
      nodeFromMat.current.color.copy(lerpColor.current).lerp(HUD_BRIGHT_COLOR, 0.38);
    }
    if (nodeToMat.current) {
      nodeToMat.current.opacity = Math.min(1, opB * 0.99);
      nodeToMat.current.color.copy(lerpColor.current).lerp(HUD_BRIGHT_COLOR, 0.38);
    }

    if (shellFromGrp.current) shellFromGrp.current.scale.setScalar(scA);
    if (shellToGrp.current) shellToGrp.current.scale.setScalar(scB);
    if (innerFromGrp.current) innerFromGrp.current.scale.setScalar(scA);
    if (innerToGrp.current) innerToGrp.current.scale.setScalar(scB);
    if (ringFromGrp.current) ringFromGrp.current.scale.setScalar(scA);
    if (ringToGrp.current) ringToGrp.current.scale.setScalar(scB);
    if (nodeFromGrp.current) nodeFromGrp.current.scale.setScalar(scA);
    if (nodeToGrp.current) nodeToGrp.current.scale.setScalar(scB);
  });

  const px = (v: number) => Math.max(1.5, v * pixelRatio);

  const commonMat = {
    ...(dotMap ? { map: dotMap } : {}),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: false,
    sizeAttenuation: false,
  } as const;

  if (n === 0) return null;

  return (
    <group ref={g}>
      <group ref={shellFromGrp}>
        <points geometry={shellFromGeo}>
          <pointsMaterial
            ref={shellFromMat}
            color={HUD_CYAN}
            size={px(4.8)}
            opacity={0.9}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={shellToGrp}>
        <points geometry={shellToGeo}>
          <pointsMaterial
            ref={shellToMat}
            color={HUD_CYAN}
            size={px(4.8)}
            opacity={0}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={innerFromGrp}>
        <points geometry={innerFromGeo}>
          <pointsMaterial
            ref={innerFromMat}
            color={HUD_DIM}
            size={px(3.4)}
            opacity={0.7}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={innerToGrp}>
        <points geometry={innerToGeo}>
          <pointsMaterial
            ref={innerToMat}
            color={HUD_DIM}
            size={px(3.4)}
            opacity={0}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={ringFromGrp}>
        <points geometry={ringFromGeo}>
          <pointsMaterial
            ref={ringFromMat}
            color={HUD_CYAN}
            size={px(4.2)}
            opacity={0.82}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={ringToGrp}>
        <points geometry={ringToGeo}>
          <pointsMaterial
            ref={ringToMat}
            color={HUD_CYAN}
            size={px(4.2)}
            opacity={0}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={nodeFromGrp}>
        <points geometry={nodeFromGeo}>
          <pointsMaterial
            ref={nodeFromMat}
            color={HUD_BRIGHT}
            size={px(7.5)}
            opacity={1}
            {...commonMat}
          />
        </points>
      </group>
      <group ref={nodeToGrp}>
        <points geometry={nodeToGeo}>
          <pointsMaterial
            ref={nodeToMat}
            color={HUD_BRIGHT}
            size={px(7.5)}
            opacity={0}
            {...commonMat}
          />
        </points>
      </group>
    </group>
  );
}

function SceneContent() {
  return (
    <SceneParallax>
      <group position={[1.38, 0.35, 0]} scale={1.75}>
        <JarvisShapeShifter speed={0.19} />
      </group>
    </SceneParallax>
  );
}

export function Scene3D() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full translate-x-[2%] md:translate-x-[7%] lg:translate-x-[11%]">
      <Canvas
        camera={{ position: [0.78, 0.2, 8.2], fov: 38 }}
        gl={{
          alpha: true,
          antialias: true,
          premultipliedAlpha: false,
          powerPreference: "high-performance",
        }}
        className="h-full w-full bg-transparent"
        dpr={[1, 2]}
        onCreated={({ gl, scene }) => {
          scene.background = null;
          gl.setClearColor(0x000000, 0);
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.22;
        }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
