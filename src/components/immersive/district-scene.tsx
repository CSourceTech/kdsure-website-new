"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import type { KdProject } from "@/data/projects";
import { SceneGuard } from "./scene-guard";
import { DistrictFallback } from "./scene-fallbacks";

type DistrictSceneProps = {
  projects: KdProject[];
  hoveredSlug: string | null;
  onHover: (slug: string | null) => void;
  reducedMotion?: boolean;
};

type Slot = {
  slug: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  style: number;
  tone: number;
};

const SLOTS: Slot[] = [
  { slug: "vvip", x: -12.2, z: -5.2, w: 2.8, d: 2.6, h: 10.4, style: 2, tone: 0 },
  { slug: "ace-hanei", x: -8.6, z: -1.6, w: 2.5, d: 2.4, h: 15.2, style: 0, tone: 1 },
  { slug: "crc-maesta", x: -5.2, z: -5.4, w: 2.9, d: 2.8, h: 19.4, style: 1, tone: 2 },
  { slug: "civitech-strings", x: -1.9, z: -8.4, w: 2.5, d: 2.5, h: 13.4, style: 2, tone: 3 },
  { slug: "irish-platinum", x: 0.6, z: -2.4, w: 3.1, d: 2.9, h: 23.6, style: 0, tone: 1 },
  { slug: "eldec-la-vida-bela", x: 4.2, z: -6.6, w: 3.0, d: 2.8, h: 18.2, style: 3, tone: 2 },
  { slug: "crc-joyous", x: 7.3, z: -2.0, w: 2.6, d: 2.5, h: 14.6, style: 1, tone: 0 },
  { slug: "brook-and-rivulet", x: 10.4, z: -6.0, w: 2.9, d: 2.8, h: 16.8, style: 0, tone: 1 },
  { slug: "spring-elmas", x: 13.4, z: -2.4, w: 2.5, d: 2.4, h: 10.2, style: 2, tone: 3 },
];

const BODY_TONES = [
  { color: "#d8d4cb", band: "#9b958c", glass: 0.05 },
  { color: "#93b8dc", band: "#eef1f4", glass: 0.14 },
  { color: "#6f93b9", band: "#cfdce8", glass: 0.18 },
  { color: "#ebe6dd", band: "#b8ad9c", glass: 0.04 },
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function WindowGrid({
  w,
  d,
  h,
  seed,
  gold,
}: {
  w: number;
  d: number;
  h: number;
  seed: number;
  gold: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const rows = Math.max(3, Math.floor(h / 0.86) - 1);
  const cols = Math.max(2, Math.floor(w / 0.62));
  const sideCols = Math.max(1, Math.floor(d / 0.9));

  const count = rows * cols + rows * sideCols * 2;
  const { matrices, colors } = useMemo(() => {
    const random = seeded(seed);
    const mats: THREE.Matrix4[] = [];
    const colsArr: THREE.Color[] = [];
    const dummy = new THREE.Object3D();
    const lit = gold ? ["#ffe2ae", "#e8bd7c", "#fff1d4"] : ["#fff0d2", "#eecb93", "#d8e8f6"];
    const dim = ["#50657a", "#31465b", "#7894ab"];
    const push = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mats.push(dummy.matrix.clone());
      const isLit = random() < (gold ? 0.58 : 0.46);
      const palette = isLit ? lit : dim;
      colsArr.push(new THREE.Color(palette[Math.floor(random() * palette.length)]));
    };
    for (let r = 0; r < rows; r++) {
      const y = 0.72 + r * ((h - 1.1) / Math.max(1, rows - 1));
      const floorShare = (random() - 0.35) * 0.4;
      for (let c = 0; c < cols; c++) {
        const x = -w / 2 + ((c + 0.5) * w) / cols;
        // Some window cells are skipped, giving each floor a hand-set, inhabited pattern.
        if (random() < Math.abs(floorShare) * 0.3) continue;
        push(x, y, d / 2 + 0.018, (w / cols) * 0.7, 0.46, 0.03);
      }
      for (let s = 0; s < 2; s++) {
        const side = s === 0 ? -1 : 1;
        for (let c = 0; c < sideCols; c++) {
          const z = -d / 2 + ((c + 0.5) * d) / sideCols;
          push(side * (w / 2 + 0.018), y, z, 0.03, 0.46, (d / sideCols) * 0.62);
        }
      }
    }
    return { matrices: mats, colors: colsArr };
  }, [d, gold, h, rows, cols, sideCols, seed, w]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < Math.min(matrices.length, count); i++) {
      mesh.setMatrixAt(i, matrices[i]);
      mesh.setColorAt(i, colors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [colors, count, matrices]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Bands({
  w,
  d,
  h,
  color,
}: {
  w: number;
  d: number;
  h: number;
  color: string;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const rows = Math.max(3, Math.floor(h / 0.86));
  const matrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    return Array.from({ length: rows }, (_, i) => {
      dummy.position.set(0, 0.98 + i * 0.86, 0);
      dummy.scale.set(w + 0.22, 0.055, d + 0.22);
      dummy.updateMatrix();
      return dummy.matrix.clone();
    });
  }, [d, rows, w]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, rows]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.2} />
    </instancedMesh>
  );
}

function Crown({
  style,
  w,
  d,
  h,
  hovered,
}: {
  style: number;
  w: number;
  d: number;
  h: number;
  hovered: boolean;
}) {
  const glow = hovered ? 2.4 : 1.35;
  if (style === 0) {
    return (
      <group position={[0, h, 0]}>
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[w * 0.72, 0.3, d * 0.72]} />
          <meshStandardMaterial color="#e9e3d8" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[w * 0.42, 0.2, d * 0.42]} />
          <meshStandardMaterial color="#d7d1c7" roughness={0.5} />
        </mesh>
        <mesh position={[0.35, 1.2, 0]}>
          <cylinderGeometry args={[0.035, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#f6f1e7" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0.35, 2.1, 0]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#ffe3ab" toneMapped={false} />
        </mesh>
      </group>
    );
  }
  if (style === 1) {
    return (
      <group position={[0, h, 0]}>
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[w * 0.9, 0.55, d * 0.9]} />
          <meshStandardMaterial color="#e9e4dc" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[w * 0.56, 0.34, d * 0.56]} />
          <meshStandardMaterial color="#d4d0c8" roughness={0.55} />
        </mesh>
        <mesh position={[-0.25, 1.5, 0]}>
          <cylinderGeometry args={[0.04, 0.06, 2.0, 8]} />
          <meshStandardMaterial color="#f3eee4" roughness={0.4} metalness={0.4} />
        </mesh>
      </group>
    );
  }
  if (style === 2) {
    return (
      <group position={[0, h, 0]}>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[w * 1.08, 0.14, d * 1.08]} />
          <meshStandardMaterial color="#f4efe5" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[w * 0.66, 0.62, d * 0.66]} />
          <meshStandardMaterial
            color="#ffe0ad"
            emissive="#ffbe73"
            emissiveIntensity={glow}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[w * 0.84, 0.08, d * 0.84]} />
          <meshStandardMaterial color="#e9e3d9" roughness={0.5} />
        </mesh>
      </group>
    );
  }
  return (
    <group position={[0, h, 0]}>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[w * 0.42, w * 0.5, 0.72, 20]} />
        <meshStandardMaterial color="#9fb9d2" roughness={0.3} metalness={0.3} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, 0.79, 0]}>
        <cylinderGeometry args={[w * 0.3, w * 0.38, 0.14, 20]} />
        <meshStandardMaterial color="#f4efe6" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.32, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 1.6, 8]} />
        <meshStandardMaterial color="#f4efe6" roughness={0.4} />
      </mesh>
    </group>
  );
}

function CityContext() {
  const buildings = useMemo(() => {
    const random = seeded(97431);
    const blocks: Array<{ x: number; z: number; w: number; d: number; h: number; color: string }> = [];
    const colors = ["#d8e2eb", "#c9d7e3", "#e8edf1", "#b8cbd9", "#dfe6ea"];
    for (let i = 0; i < 95; i++) {
      const x = (random() - 0.5) * 86;
      const z = -14 - random() * 34;
      const h = 1.2 + random() * 4.2 + (Math.abs(x) > 20 ? random() * 2.5 : 0);
      blocks.push({
        x,
        z,
        w: 1.1 + random() * 2.1,
        d: 1.1 + random() * 2.0,
        h,
        color: colors[Math.floor(random() * colors.length)],
      });
    }
    return blocks;
  }, []);
  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={b.color} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Tower({
  project,
  slot,
  hovered,
  onHover,
}: {
  project: KdProject;
  slot: Slot;
  hovered: boolean;
  onHover: (slug: string | null) => void;
}) {
  const router = useRouter();
  const group = useRef<THREE.Group>(null);
  const haloMat = useRef<THREE.MeshBasicMaterial>(null);
  const tone = BODY_TONES[slot.tone];
  const seed = project.id * 7919 + slot.x * 31;

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 5.2);
    const goalY = hovered ? 0.5 : 0;
    const goalS = hovered ? 1.022 : 1;
    g.position.y += (goalY - g.position.y) * k;
    const s = g.scale.x + (goalS - g.scale.x) * k;
    g.scale.set(s, 1 + (goalS - 1) * 0.6, s);
    if (haloMat.current) {
      haloMat.current.opacity += ((hovered ? 0.75 : 0) - haloMat.current.opacity) * k;
    }
  });

  const body = useMemo(
    () => (
      <>
        <mesh position={[0, slot.h / 2, 0]}>
          <boxGeometry args={[slot.w, slot.h, slot.d]} />
          <meshPhysicalMaterial
            color={tone.color}
            roughness={tone.glass > 0.1 ? 0.2 : 0.52}
            metalness={tone.glass > 0.1 ? 0.32 : 0.08}
            clearcoat={tone.glass > 0.1 ? 0.75 : 0.2}
            transparent={tone.glass > 0.1}
            opacity={tone.glass > 0.1 ? 0.9 : 1}
          />
        </mesh>
        <Bands w={slot.w} d={slot.d} h={slot.h} color={tone.band} />
        <WindowGrid w={slot.w} d={slot.d} h={slot.h} seed={seed} gold={slot.tone % 2 === 1} />
        <Crown style={slot.style} w={slot.w} d={slot.d} h={slot.h} hovered={hovered} />
      </>
    ),
    [hovered, seed, slot.d, slot.h, slot.style, slot.tone, slot.w, tone],
  );

  return (
    <group ref={group} position={[slot.x, 0, slot.z]}>
      {body}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[Math.max(slot.w, slot.d) * 0.88, Math.max(slot.w, slot.d) * 0.98, 56]} />
        <meshBasicMaterial ref={haloMat} color="#fff1d0" transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Dedicated hit target for the whole tower. */}
      <mesh
        position={[0, slot.h / 2 + 0.4, 0]}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(project.slug);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          onHover(null);
          document.body.style.cursor = "";
        }}
        onClick={(event) => {
          event.stopPropagation();
          document.body.style.cursor = "";
          router.push(`/projects/${project.slug}`);
        }}
      >
        <boxGeometry args={[slot.w + 0.7, slot.h + 1.1, slot.d + 0.9]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraRig({
  reducedMotion,
  active,
}: {
  reducedMotion: boolean;
  active: boolean;
}) {
  const size = useThree((state) => state.size);
  const aspect = size.width / Math.max(1, size.height);
  const fitZ = Math.min(
    72,
    Math.max(24, 15.2 / (Math.tan((38 * Math.PI) / 360) * Math.max(0.3, aspect))),
  );
  useFrame(({ camera, pointer, clock }, delta) => {
    const k = 1 - Math.exp(-delta * 2.2);
    const drift = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.075) * 0.9;
    const targetX = drift + pointer.x * 1.25;
    const targetY = 8.6 + (fitZ - 24) * 0.045 + pointer.y * 0.35;
    camera.position.x += (targetX - camera.position.x) * k;
    camera.position.y += (targetY - camera.position.y) * k;
    camera.position.z += (fitZ - camera.position.z) * k;
    camera.lookAt(0, 11.2, -2.6);
  });
  return active ? <CityContext /> : null;
}

function District({
  projects,
  hoveredSlug,
  onHover,
  reducedMotion,
}: DistrictSceneProps) {
  const items = useMemo(() => {
    const bySlug = new Map(projects.map((p) => [p.slug, p]));
    const used = new Set<string>();
    return SLOTS.map((slot) => {
      let project = bySlug.get(slot.slug);
      if (!project) {
        project = projects.find((p) => !used.has(p.slug));
      }
      if (!project || used.has(project.slug)) return null;
      used.add(project.slug);
      return { slot, project };
    }).filter((item): item is { slot: Slot; project: KdProject } => Boolean(item));
  }, [projects]);

  return (
    <>
      <fog attach="fog" args={["#cfdfea", 34, 96]} />
      <hemisphereLight args={["#f6fbff", "#8b9aaa", 1.25]} />
      <directionalLight position={[10, 20, 14]} intensity={2.2} color="#ffefd9" />
      <directionalLight position={[-12, 10, 6]} intensity={0.85} color="#a9cef5" />
      <pointLight position={[0, 4, 10]} intensity={20} color="#ffdba6" distance={30} decay={1.8} />
      {/* Ground / city podium */}
      <mesh position={[0, -0.02, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[150, 110]} />
        <meshStandardMaterial color="#d5e2ec" roughness={0.95} />
      </mesh>
      <CityContext />
      {/* A low band of distant horizon silhouettes so the skyline reads as a city, not a plinth */}
      <mesh position={[-28, 2.2, -30]}>
        <boxGeometry args={[22, 4.4, 3]} />
        <meshStandardMaterial color="#c5d5e2" roughness={0.95} />
      </mesh>
      <mesh position={[26, 2.6, -32]}>
        <boxGeometry args={[26, 5.2, 3.4]} />
        <meshStandardMaterial color="#cbdae6" roughness={0.95} />
      </mesh>
      {items.map(({ slot, project }) => (
        <Tower
          key={project.slug}
          project={project}
          slot={slot}
          hovered={hoveredSlug === project.slug}
          onHover={onHover}
        />
      ))}
      <CameraRig reducedMotion={Boolean(reducedMotion)} active />
    </>
  );
}

export default function DistrictScene(props: DistrictSceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div ref={wrapRef} className="h-full w-full">
      <SceneGuard
        fallback={
          <DistrictFallback
            projects={props.projects}
            hoveredSlug={props.hoveredSlug}
            onHover={props.onHover}
          />
        }
      >
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.6]}
            camera={{ position: [0, 9.4, 36], fov: 38, near: 0.1, far: 260 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onPointerMissed={() => props.onHover(null)}
          >
            <District {...props} />
          </Canvas>
        </Suspense>
      </SceneGuard>
    </div>
  );
}