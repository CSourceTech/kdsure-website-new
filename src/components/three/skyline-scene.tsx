"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group, Mesh } from "three";

type Building = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
  glass: boolean;
  accent: string | null;
  rot: number;
};

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCity(): Building[] {
  const random = rng(20261229);
  const palette = ["#ffffff", "#f3fbff", "#d7effc", "#b6dff5", "#e8f6fd", "#9bcdea"];
  const accents = ["#0a9bea", "#0a2439", "#7bd0f7", "#ffc56b"];
  const list: Building[] = [];

  // Hand-placed hero towers for a deliberate silhouette.
  const heroes: Array<[number, number, number, number, number]> = [
    [1.9, -6.4, 32, 7.2, 19],
    [-1.9, -8.2, 28, 6.0, 15.6],
    [5.4, -10, 22, 6.0, 13.4],
    [-6.0, -10.8, 20, 5.8, 11.8],
    [8.6, -14, 16, 5.4, 9.6],
    [-9.4, -14.6, 15, 5.2, 8.8],
    [0.2, -13.8, 18, 5.4, 11.2],
  ];
  for (const [x, z, h, w, d] of heroes) {
    list.push({
      x,
      z,
      w,
      d,
      h,
      color: random() > 0.5 ? "#8ccff0" : random() > 0.5 ? "#5fb6e2" : "#acdcf5",
      glass: true,
      accent: accents[Math.floor(random() * accents.length)] ?? "#0a9bea",
      rot: (random() - 0.5) * 0.14,
    });
  }

  // Mid-rise and low-rise context.
  for (let i = 0; i < 72; i++) {
    const x = (random() - 0.5) * 44;
    const z = -19 + random() * 16;
    if (Math.abs(x) < 2.4 && z > -13) continue;
    const dist = Math.hypot(x * 0.55, z + 4);
    const h = Math.max(2.2, 10.5 - dist * 0.34 + random() * 4.5);
    list.push({
      x,
      z,
      w: 1.2 + random() * 2.2,
      d: 1.2 + random() * 2.2,
      h: Math.min(h, 11),
      color: palette[Math.floor(random() * palette.length)] ?? "#ffffff",
      glass: false,
      accent: random() > 0.8 ? "#0a9bea" : null,
      rot: (random() - 0.5) * 0.35,
    });
  }
  return list;
}

function BuildingMesh({ b }: { b: Building }) {
  const capColor = b.accent ?? "#ffffff";
  return (
    <group position={[b.x, 0, b.z]} rotation={[0, b.rot, 0]}>
      <mesh position={[0, b.h / 2, 0]} castShadow={false}>
        <boxGeometry args={[b.w, b.h, b.d]} />
        {b.glass ? (
          <meshPhysicalMaterial
            color={b.color}
            roughness={0.18}
            metalness={0.12}
            clearcoat={0.7}
            transparent
            opacity={0.9}
          />
        ) : (
          <meshStandardMaterial color={b.color} roughness={0.85} metalness={0} />
        )}
      </mesh>
      {/* Roof crown */}
      <mesh position={[0, b.h + 0.18, 0]}>
        <boxGeometry args={[b.w * 0.62, 0.36, b.d * 0.62]} />
        <meshStandardMaterial color={capColor} roughness={0.6} />
      </mesh>
      {b.glass ? (
        <>
          {Array.from({ length: Math.floor(b.h / 1.15) }).map((_, i) => (
            <mesh key={i} position={[0, 0.7 + i * 1.15, 0]}>
              <boxGeometry args={[b.w + 0.22, 0.075, b.d + 0.22]} />
              <meshStandardMaterial color="#ffffff" roughness={0.5} />
            </mesh>
          ))}
          <mesh position={[b.w * 0.26, b.h * 0.68, b.d / 2 + 0.03]}>
            <boxGeometry args={[b.w * 0.12, b.h * 0.52, 0.05]} />
            <meshStandardMaterial color={capColor} roughness={0.35} />
          </mesh>
        </>
      ) : null}
    </group>
  );
}

function Clouds() {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = Math.sin(clock.elapsedTime * 0.055) * 1.8;
  });
  const cloudColor = "#ffffff";
  return (
    <group ref={ref}>
      <Float speed={0.55} rotationIntensity={0} floatIntensity={0.6}>
        <group position={[-11, 12.5, -15]} scale={[2.8, 1, 1.6]}>
          <mesh>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color={cloudColor} transparent opacity={0.44} roughness={1} />
          </mesh>
          <mesh position={[1.1, 0.2, 0.1]}>
            <sphereGeometry args={[0.8, 20, 20]} />
            <meshStandardMaterial color={cloudColor} transparent opacity={0.38} roughness={1} />
          </mesh>
          <mesh position={[-1.05, -0.1, -0.1]}>
            <sphereGeometry args={[0.7, 20, 20]} />
            <meshStandardMaterial color={cloudColor} transparent opacity={0.34} roughness={1} />
          </mesh>
        </group>
      </Float>
      <Float speed={0.4} rotationIntensity={0} floatIntensity={0.8}>
        <group position={[11, 14, -20]} scale={[3.6, 1.15, 1.9]}>
          <mesh>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color={cloudColor} transparent opacity={0.35} roughness={1} />
          </mesh>
          <mesh position={[1.3, 0.15, 0.1]}>
            <sphereGeometry args={[0.85, 20, 20]} />
            <meshStandardMaterial color={cloudColor} transparent opacity={0.3} roughness={1} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function CameraRig() {
  const size = useThree((state) => state.size);
  useFrame(({ camera, pointer }, delta) => {
    const k = 1 - Math.exp(-delta * 2.4);
    const aspect = size.width / Math.max(1, size.height);
    // Pull the camera back on portrait screens so the skyline stays a skyline rather than a wall of towers.
    const baseZ = aspect < 0.7 ? 88 : aspect < 1 ? 66 : aspect < 1.3 ? 46 : aspect < 1.6 ? 31 : 19;
    const targetX = pointer.x * 1.8;
    const targetY = 7.6 + pointer.y * 0.55;
    camera.position.x += (targetX - camera.position.x) * k;
    camera.position.y += (targetY - camera.position.y) * k;
    camera.position.z += (baseZ - camera.position.z) * k;
    camera.lookAt(0, aspect < 0.8 ? 5.2 : 6.2, -5);
  });
  return null;
}

function City() {
  const buildings = useMemo(() => makeCity(), []);
  const ground = useRef<Mesh>(null);
  return (
    <>
      <color attach="background" args={["#cbeaff"]} />
      <fog attach="fog" args={["#d9f2ff", 34, 150]} />
      <hemisphereLight args={["#e9f8ff", "#8fc8e6", 1.15]} />
      <directionalLight position={[8, 16, 10]} intensity={2.3} color="#fff5e2" />
      <directionalLight position={[-10, 8, -8]} intensity={0.65} color="#9bdcff" />
      <group>
        {buildings.map((b, i) => (
          <BuildingMesh key={i} b={b} />
        ))}
      </group>
      {/* Ground haze plane */}
      <mesh ref={ground} position={[0, -0.08, -8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[110, 80]} />
        <meshStandardMaterial color="#c4e7f9" roughness={1} />
      </mesh>
      <Clouds />
      <CameraRig />
    </>
  );
}

export default function SkylineScene() {
  return (
    <Suspense fallback={null}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 7.6, 19], fov: 38, near: 0.1, far: 300 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <City />
      </Canvas>
    </Suspense>
  );
}