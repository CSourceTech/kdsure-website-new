"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneGuard } from "./scene-guard";
import { CloudTowerFallback } from "./scene-fallbacks";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const FLOORS = 26;
const FLOOR_H = 0.62;
const W = 3.3;
const D = 2.9;

function HeroTower({ seed }: { seed: number }) {
  const group = useRef<THREE.Group>(null);
  const windows = useMemo(() => {
    const random = seeded(seed);
    const out: Array<{ x: number; y: number; z: number; w: number; h: number; side: boolean; c: string }> = [];
    for (let f = 0; f < FLOORS; f++) {
      const y = 0.9 + f * FLOOR_H + 0.26;
      for (let c = 0; c < 3; c++) {
        if (random() < 0.16) continue;
        const x = -W / 2 + ((c + 0.5) * W) / 3;
        const warm = random() < 0.58;
        out.push({
          x,
          y,
          z: D / 2 + 0.017,
          w: W / 3 - 0.32,
          h: 0.32,
          side: false,
          c: warm ? (random() > 0.5 ? "#ffe3b2" : "#e9bf7d") : "#53718a",
        });
      }
      for (const side of [-1, 1]) {
        if (random() < 0.24) continue;
        out.push({
          x: side * (W / 2 + 0.017),
          y,
          z: -0.25,
          w: D * 0.52,
          h: 0.32,
          side: true,
          c: random() < 0.5 ? "#ffe3b2" : "#67849a",
        });
      }
    }
    return out;
  }, [seed]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime * 0.12) * 0.045;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* Core volume */}
      <mesh position={[0, 0.9 + (FLOORS * FLOOR_H) / 2, 0]}>
        <boxGeometry args={[W, FLOORS * FLOOR_H, D]} />
        <meshPhysicalMaterial
          color="#6f9ab8"
          roughness={0.16}
          metalness={0.5}
          clearcoat={0.85}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Solid stone-clad side bays */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (W / 2 + 0.18), 0.9 + (FLOORS * FLOOR_H) / 2, -0.2]}>
          <boxGeometry args={[0.36, FLOORS * FLOOR_H, D * 0.78]} />
          <meshStandardMaterial color="#c7bcaa" roughness={0.55} metalness={0.1} />
        </mesh>
      ))}
      {/* Balcony slabs */}
      {Array.from({ length: FLOORS }).map((_, f) => (
        <group key={f} position={[0, 0.9 + f * FLOOR_H, 0]}>
          <mesh>
            <boxGeometry args={[W + 0.62, 0.11, D + 0.56]} />
            <meshStandardMaterial color="#d5ccbd" roughness={0.5} metalness={0.12} />
          </mesh>
          <mesh position={[0, 0.2, D / 2 + 0.29]}>
            <boxGeometry args={[W + 0.6, 0.24, 0.035]} />
            <meshPhysicalMaterial color="#8fb8d2" roughness={0.1} metalness={0.3} transparent opacity={0.45} />
          </mesh>
        </group>
      ))}
      {/* Infinity-edge balconies on the corners */}
      {Array.from({ length: FLOORS }).map((_, f) => (
        <mesh key={`b-${f}`} position={[0, 0.9 + f * FLOOR_H + 0.34, D / 2 + 0.08]}>
          <boxGeometry args={[W - 0.3, 0.36, 0.05]} />
          <meshPhysicalMaterial color="#6fa3c2" roughness={0.14} metalness={0.35} transparent opacity={0.62} />
        </mesh>
      ))}
      {/* Lit windows */}
      {windows.map((win, i) =>
        win.side ? (
          <mesh key={i} position={[win.x, win.y, win.z]}>
            <boxGeometry args={[0.03, win.h, win.w]} />
            <meshBasicMaterial color={win.c} toneMapped={false} transparent opacity={0.92} />
          </mesh>
        ) : (
          <mesh key={i} position={[win.x, win.y, win.z]}>
            <boxGeometry args={[win.w, win.h, 0.03]} />
            <meshBasicMaterial color={win.c} toneMapped={false} transparent opacity={0.92} />
          </mesh>
        ),
      )}
      {/* Vertical stone fins */}
      {[-0.33, 0.33].map((x) => (
        <mesh key={x} position={[x * W, 0.9 + (FLOORS * FLOOR_H) / 2, D / 2 + 0.14]}>
          <boxGeometry args={[0.12, FLOORS * FLOOR_H, 0.3]} />
          <meshStandardMaterial color="#ded5c6" roughness={0.5} />
        </mesh>
      ))}
      {/* Podium / arrival */}
      <mesh position={[0, 0.42, 0.3]}>
        <boxGeometry args={[6.4, 0.84, 4.6]} />
        <meshStandardMaterial color="#b3a898" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.9, 0.3]}>
        <boxGeometry args={[7.2, 0.14, 5.2]} />
        <meshStandardMaterial color="#d8cfc0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.42, 2.61]}>
        <boxGeometry args={[5.0, 0.36, 0.04]} />
        <meshBasicMaterial color="#ffe0ab" toneMapped={false} />
      </mesh>
      {/* Crown garden */}
      <group position={[0, 0.9 + FLOORS * FLOOR_H + 0.08, 0]}>
        <mesh>
          <boxGeometry args={[W + 0.86, 0.16, D + 0.82]} />
          <meshStandardMaterial color="#e9e3da" roughness={0.55} />
        </mesh>
        {[-1.7, -0.8, 0.2, 1.1, 1.8].map((x, i) => (
          <group key={x} position={[x, 0, i % 2 === 0 ? 0.7 : -0.8]}>
            <mesh position={[0, 0.34, 0]}>
              <cylinderGeometry args={[0.04, 0.06, 0.68, 7]} />
              <meshStandardMaterial color="#655340" roughness={1} />
            </mesh>
            <mesh position={[0, 0.86, 0]}>
              <icosahedronGeometry args={[0.36 + (i % 3) * 0.07, 1]} />
              <meshStandardMaterial color={i % 2 ? "#7b947f" : "#637f6c"} roughness={0.95} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.2, 0.28, 0.2]}>
          <boxGeometry args={[1.7, 0.42, 1.5]} />
          <meshStandardMaterial color="#a8c7db" roughness={0.15} metalness={0.2} transparent opacity={0.8} />
        </mesh>
        <mesh position={[1.7, 0.42, 0.2]}>
          <cylinderGeometry args={[0.03, 0.04, 1.6, 8]} />
          <meshStandardMaterial color="#f3eee5" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function Rig() {
  const size = useThree((s) => s.size);
  const aspect = size.width / Math.max(1, size.height);
  const baseZ = aspect < 0.85 ? 30 : aspect < 1.2 ? 25 : 22;
  useFrame(({ camera, pointer }, delta) => {
    const k = 1 - Math.exp(-delta * 1.8);
    const target = { x: pointer.x * 0.8, y: 8.3 + pointer.y * 0.35, z: baseZ };
    camera.position.x += (target.x - camera.position.x) * k;
    camera.position.y += (target.y - camera.position.y) * k;
    camera.position.z += (target.z - camera.position.z) * k;
    camera.lookAt(0, 8.2, 0);
  });
  return null;
}

export default function CloudTowerScene({ seed = 1 }: { seed?: number }) {
  return (
    <SceneGuard fallback={<CloudTowerFallback seed={seed} />}>
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 8.3, 22], fov: 36, near: 0.1, far: 120 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <hemisphereLight args={["#fff4e6", "#5f6f80", 0.95]} />
          <directionalLight position={[6, 14, 9]} intensity={2.3} color="#fff0dc" />
          <directionalLight position={[-7, 8, 5]} intensity={0.6} color="#8fb7de" />
          <pointLight position={[0, 4, 8]} intensity={16} color="#ffd9a3" distance={22} decay={1.8} />
          <HeroTower seed={seed} />
          <Rig />
        </Canvas>
      </Suspense>
    </SceneGuard>
  );
}