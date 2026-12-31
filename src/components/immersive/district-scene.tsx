"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import type { KdProject } from "@/data/projects";
import { SceneGuard } from "./scene-guard";
import { DistrictFallback } from "./scene-fallbacks";
import {
  createFacadeMaterials,
  disposeFacadeMaterials,
  useFacadeTextures,
  type FacadeKey,
} from "./facades";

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
  facade: FacadeKey;
};

const FACADE_INDEX: Record<FacadeKey, number> = {
  ivory: 0,
  amber: 1,
  glass: 2,
  aqua: 3,
};

const SLOTS: Slot[] = [
  { slug: "vvip", x: -12.2, z: -5.2, w: 2.8, d: 2.6, h: 10.4, style: 2, facade: "ivory" },
  { slug: "ace-hanei", x: -8.6, z: -1.6, w: 2.5, d: 2.4, h: 15.2, style: 0, facade: "aqua" },
  { slug: "crc-maesta", x: -5.2, z: -5.4, w: 2.9, d: 2.8, h: 19.4, style: 1, facade: "glass" },
  { slug: "civitech-strings", x: -1.9, z: -8.4, w: 2.5, d: 2.5, h: 13.4, style: 2, facade: "amber" },
  { slug: "irish-platinum", x: 0.6, z: -2.4, w: 3.1, d: 2.9, h: 23.6, style: 0, facade: "ivory" },
  { slug: "eldec-la-vida-bela", x: 4.2, z: -6.6, w: 3.0, d: 2.8, h: 18.2, style: 3, facade: "aqua" },
  { slug: "crc-joyous", x: 7.3, z: -2.0, w: 2.6, d: 2.5, h: 14.6, style: 1, facade: "ivory" },
  { slug: "brook-and-rivulet", x: 10.4, z: -6.0, w: 2.9, d: 2.8, h: 16.8, style: 0, facade: "amber" },
  { slug: "spring-elmas", x: 13.4, z: -2.4, w: 2.5, d: 2.4, h: 10.2, style: 2, facade: "glass" },
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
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
  texture,
  hovered,
  onHover,
}: {
  project: KdProject;
  slot: Slot;
  texture: THREE.Texture;
  hovered: boolean;
  onHover: (slug: string | null) => void;
}) {
  const router = useRouter();
  const group = useRef<THREE.Group>(null);
  const haloMat = useRef<THREE.MeshBasicMaterial>(null);

  // Real project photography mapped onto the tower, all graded to the same
  // champagne-and-sky palette with one shared floor rhythm.
  const materials = useMemo(
    () =>
      createFacadeMaterials(texture, slot.w, slot.h, slot.d, {
        tileHeight: 7.2,
        tint: "#fff9f0",
        roughness: 0.46,
        metalness: 0.18,
        emissiveIntensity: 0.12,
        offsetY: ((project.id * 37) % 100) / 640,
      }),
    [project.id, slot.d, slot.h, slot.w, texture],
  );

  useEffect(() => () => disposeFacadeMaterials(materials), [materials]);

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
    // Smooth glow rather than an abrupt snap when hovering a tower.
    materials.forEach((material) => {
      if (material instanceof THREE.MeshStandardMaterial) {
        material.emissiveIntensity += ((hovered ? 0.36 : 0.12) - material.emissiveIntensity) * k;
      }
    });
  });

  const body = useMemo(
    () => (
      <>
        <mesh position={[0, slot.h / 2, 0]} material={materials}>
          <boxGeometry args={[slot.w, slot.h, slot.d]} />
        </mesh>
        {/* Champagne corner fins frame each tower in the shared palette. */}
        {[
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ].map(([sx, sz]) => (
          <mesh
            key={`${sx}${sz}`}
            position={[sx * (slot.w / 2), slot.h / 2, sz * (slot.d / 2)]}
          >
            <boxGeometry args={[0.11, slot.h, 0.11]} />
            <meshStandardMaterial color="#eadbc2" roughness={0.45} metalness={0.22} />
          </mesh>
        ))}
        {/* Roof parapet */}
        <mesh position={[0, slot.h + 0.05, 0]}>
          <boxGeometry args={[slot.w + 0.26, 0.16, slot.d + 0.26]} />
          <meshStandardMaterial color="#e6d7be" roughness={0.55} metalness={0.15} />
        </mesh>
        <Crown style={slot.style} w={slot.w} d={slot.d} h={slot.h} hovered={hovered} />
      </>
    ),
    [hovered, materials, slot.d, slot.h, slot.style, slot.w],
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
  // On portrait screens, frame the central cluster as a tall skyline instead of
  // pulling the camera far back to fit every tower in a narrow strip.
  const fitZ =
    aspect < 1
      ? 45
      : Math.min(72, Math.max(24, 16.2 / (Math.tan((38 * Math.PI) / 360) * Math.max(0.3, aspect))));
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
  const facades = useFacadeTextures();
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
          texture={facades[FACADE_INDEX[slot.facade]] ?? facades[0]}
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