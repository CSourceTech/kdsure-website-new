"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { SceneGuard } from "./scene-guard";
import { ShowroomFallback } from "./scene-fallbacks";

export const SHOWROOM_FLOORS = 10;
const FH = 0.96;
const BASE_Y = 1.28;
const PLATE_W = 5.2;
const BALCONY_FRONT = 2.72;

type SceneProps = {
  activeFloor: number;
  onSelect: (floor: number) => void;
  pale?: boolean;
};

function Sofa({ x = -1.35, z = 0.1 }: { x?: number; z?: number }) {
  return (
    <group position={[x, 0.14, z]}>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.16, 0.14, 0.46]} />
        <meshStandardMaterial color="#d9cdbd" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.24, -0.2]}>
        <boxGeometry args={[1.16, 0.28, 0.1]} />
        <meshStandardMaterial color="#dfd3c3" roughness={0.95} />
      </mesh>
      {[-0.5, 0.5].map((sx) => (
        <mesh key={sx} position={[sx, 0.17, 0]}>
          <boxGeometry args={[0.12, 0.2, 0.44]} />
          <meshStandardMaterial color="#c9baa7" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0.22, 0.26, 0.02]}>
        <boxGeometry args={[0.26, 0.15, 0.34]} />
        <meshStandardMaterial color="#b0724e" roughness={1} />
      </mesh>
    </group>
  );
}

function Table({ x = -1.25, z = 0.66 }: { x?: number; z?: number }) {
  return (
    <group position={[x, 0.14, z]}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 20]} />
        <meshStandardMaterial color="#9b7453" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.18, 12]} />
        <meshStandardMaterial color="#6c4e37" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Bed({ x = 1.4 }: { x?: number }) {
  return (
    <group position={[x, 0.14, -0.72]}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.32, 0.18, 0.92]} />
        <meshStandardMaterial color="#e2d7c7" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.44, -0.44]}>
        <boxGeometry args={[1.48, 0.54, 0.1]} />
        <meshStandardMaterial color="#6f5a45" roughness={0.85} />
      </mesh>
      {[-0.34, 0.34].map((px) => (
        <mesh key={px} position={[px, 0.33, -0.26]}>
          <boxGeometry args={[0.46, 0.1, 0.28]} />
          <meshStandardMaterial color="#f5f0e8" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.32, 0.18]}>
        <boxGeometry args={[1.3, 0.06, 0.4]} />
        <meshStandardMaterial color="#ac875f" roughness={1} />
      </mesh>
      {[-0.82, 0.82].map((sx) => (
        <group key={sx} position={[sx, 0.2, -0.28]}>
          <mesh>
            <boxGeometry args={[0.22, 0.24, 0.22]} />
            <meshStandardMaterial color="#332d27" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.06, 0.09, 0.16, 12]} />
            <meshStandardMaterial color="#ffe1a9" emissive="#ffbe73" emissiveIntensity={1.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Plant({ x, z, s = 1 }: { x: number; z: number; s?: number }) {
  return (
    <group position={[x, 0.14, z]} scale={s}>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.1, 0.13, 0.26, 12]} />
        <meshStandardMaterial color="#eae3d8" roughness={0.8} />
      </mesh>
      {[0, 0.6, 1.2, 1.8, 2.4].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.1, 0.42 + (i % 2) * 0.08, Math.sin(angle) * 0.1]}
          rotation={[0.45 * Math.sin(angle), angle, 0.5 * Math.cos(angle)]}
          scale={[0.14, 0.32, 0.06]}
        >
          <sphereGeometry args={[0.5, 10, 8]} />
          <meshStandardMaterial color={i % 2 ? "#55735d" : "#688773"} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

function Floor({
  index,
  active,
  onSelect,
}: {
  index: number;
  active: boolean;
  onSelect: (floor: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const y = BASE_Y + index * FH;
  const slabW = PLATE_W + 0.36;
  const slabD = BALCONY_FRONT + 1.7;

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 5.5);
    const goalZ = active ? 0.34 : hovered ? 0.18 : 0;
    g.position.z += (goalZ - g.position.z) * k;
  });

  const trimColor = active ? "#fff3df" : hovered ? "#d6c7ad" : "#9a8d78";
  const trimEmissive = active ? "#ffd9a0" : hovered ? "#9f8d72" : "#5e5445";

  return (
    <group
      ref={group}
      position={[0, y, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
      }}
    >
      {/* Floor slab + terrace */}
      <mesh position={[0, 0, 0.22]}>
        <boxGeometry args={[slabW, 0.14, slabD]} />
        <meshStandardMaterial color="#24211d" roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.012, 0.22]}>
        <boxGeometry args={[slabW - 0.35, 0.025, slabD - 0.32]} />
        <meshStandardMaterial color="#5a4635" roughness={0.75} />
      </mesh>
      {/* Glowing front edge */}
      <mesh position={[0, 0.01, slabD / 2 + 0.235]}>
        <boxGeometry args={[slabW, 0.045, 0.04]} />
        <meshStandardMaterial color={trimColor} emissive={trimEmissive} emissiveIntensity={active ? 2.1 : 0.85} roughness={0.4} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 0.44, -1.5]}>
        <boxGeometry args={[PLATE_W - 0.1, 0.78, 0.08]} />
        <meshStandardMaterial color="#786a5a" roughness={0.9} />
      </mesh>
      {/* Warm feature panels on back wall */}
      <mesh position={[-1.35, 0.46, -1.44]}>
        <boxGeometry args={[1.45, 0.55, 0.025]} />
        <meshStandardMaterial color="#8d7860" roughness={0.75} />
      </mesh>
      <mesh position={[1.38, 0.46, -1.44]}>
        <boxGeometry args={[1.7, 0.55, 0.025]} />
        <meshStandardMaterial color="#6c5f51" roughness={0.9} />
      </mesh>
      {/* Vertical wood slats */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[-1.95 + i * 0.2, 0.46, -1.41]}>
          <boxGeometry args={[0.045, 0.6, 0.03]} />
          <meshStandardMaterial color="#a47e58" roughness={0.8} />
        </mesh>
      ))}

      {/* Glass sides and rear outer skin (front left open as a cutaway) */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (PLATE_W / 2 + 0.02), 0.45, 0.08]}>
          <boxGeometry args={[0.045, 0.86, 3.35]} />
          <meshPhysicalMaterial color="#7da7bf" roughness={0.08} metalness={0.25} transparent opacity={0.25} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, 0.45, -1.57]}>
        <boxGeometry args={[PLATE_W + 0.08, 0.86, 0.04]} />
        <meshPhysicalMaterial color="#7da7bf" roughness={0.1} metalness={0.25} transparent opacity={0.2} depthWrite={false} />
      </mesh>

      {/* Dividing partition between living and bedroom bays */}
      <mesh position={[0.2, 0.45, -0.44]}>
        <boxGeometry args={[0.07, 0.82, 2.0]} />
        <meshStandardMaterial color="#4b453d" roughness={0.85} />
      </mesh>

      {/* Service core */}
      <mesh position={[0.2, 0.44, -1.15]}>
        <boxGeometry args={[0.56, 0.88, 0.6]} />
        <meshStandardMaterial color="#2f2b27" roughness={0.6} metalness={0.25} />
      </mesh>
      <mesh position={[0.2, 0.42, -0.845]}>
        <boxGeometry args={[0.24, 0.66, 0.02]} />
        <meshStandardMaterial color="#c19d69" roughness={0.3} metalness={0.65} />
      </mesh>

      {/* Interior furnishing: living bay + bedroom bay */}
      <Sofa />
      <Table />
      <Plant x={-2.1} z={0.75} s={0.74} />
      <mesh position={[-1.35, 0.32, -1.3]}>
        <boxGeometry args={[1.45, 0.08, 0.34]} />
        <meshStandardMaterial color="#3d352e" roughness={0.65} />
      </mesh>
      <mesh position={[-1.35, 0.55, -1.44]}>
        <boxGeometry args={[0.95, 0.42, 0.03]} />
        <meshStandardMaterial color="#0d0d0c" emissive="#52657a" emissiveIntensity={0.5} roughness={0.2} />
      </mesh>
      <Bed />
      <Plant x={2.25} z={0.35} s={0.68} />

      {/* Ceiling and warm light strips */}
      <mesh position={[0, 0.88, 0.22]}>
        <boxGeometry args={[slabW - 0.1, 0.06, slabD - 0.2]} />
        <meshStandardMaterial color="#1c1a18" roughness={0.7} />
      </mesh>
      <mesh position={[-1.25, 0.835, -0.3]}>
        <boxGeometry args={[1.0, 0.025, 0.14]} />
        <meshStandardMaterial color="#ffe2ae" emissive="#ffc27a" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <mesh position={[1.38, 0.835, -0.7]}>
        <boxGeometry args={[1.2, 0.025, 0.12]} />
        <meshStandardMaterial color="#ffe2ae" emissive="#ffc27a" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
      {active ? (
        <>
          <pointLight position={[-1.25, 0.6, 0.25]} intensity={7.5} distance={4.2} decay={1.7} color="#ffd4a0" />
          <pointLight position={[1.38, 0.6, -0.35]} intensity={5.5} distance={3.8} decay={1.7} color="#ffcf96" />
        </>
      ) : null}

      {/* Balcony rail */}
      <mesh position={[0, 0.38, BALCONY_FRONT]}>
        <boxGeometry args={[slabW - 0.25, 0.56, 0.035]} />
        <meshPhysicalMaterial color="#b0d2e4" roughness={0.08} metalness={0.25} transparent opacity={0.26} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.67, BALCONY_FRONT]}>
        <boxGeometry args={[slabW - 0.2, 0.035, 0.05]} />
        <meshStandardMaterial color={trimColor} roughness={0.35} metalness={0.45} />
      </mesh>
      {[-1.2, 0.4].map((x) => (
        <group key={x} position={[x, 0.34, 2.1]}>
          <mesh>
            <boxGeometry args={[0.46, 0.16, 0.5]} />
            <meshStandardMaterial color="#d6cfc4" roughness={1} />
          </mesh>
          <mesh position={[0, 0.2, -0.2]}>
            <boxGeometry args={[0.46, 0.26, 0.08]} />
            <meshStandardMaterial color="#cfc8bc" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Lobby() {
  return (
    <group>
      {/* Ground plane / plinth */}
      <mesh position={[0, 0.02, 0.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[10, 56]} />
        <meshStandardMaterial color="#11100e" roughness={0.38} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.035, 0.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.4, 8.55, 70]} />
        <meshBasicMaterial color="#c9b28a" transparent opacity={0.55} />
      </mesh>

      {/* Lobby / podium */}
      <mesh position={[0, 0.58, 0.25]}>
        <boxGeometry args={[6.8, 1.0, 5.0]} />
        <meshStandardMaterial color="#26241f" roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.09, 0.25]}>
        <boxGeometry args={[7.2, 0.18, 5.4]} />
        <meshStandardMaterial color="#3b352d" roughness={0.55} metalness={0.2} />
      </mesh>

      {/* Canopy */}
      <mesh position={[-0.2, 1.1, 2.35]}>
        <boxGeometry args={[6.3, 0.13, 1.7]} />
        <meshStandardMaterial color="#e6e0d6" roughness={0.4} metalness={0.15} />
      </mesh>
      <mesh position={[-0.2, 1.025, 2.35]}>
        <boxGeometry args={[5.7, 0.035, 1.5]} />
        <meshStandardMaterial color="#ffe5b5" emissive="#ffcb85" emissiveIntensity={1.8} />
      </mesh>
      {[-2.6, 2.1].map((x) => (
        <mesh key={x} position={[x, 0.7, 3.12]}>
          <boxGeometry args={[0.13, 0.82, 0.13]} />
          <meshStandardMaterial color="#d4c6ae" roughness={0.3} metalness={0.5} />
        </mesh>
      ))}

      {/* Glazed lobby wall and reception */}
      <mesh position={[-0.5, 0.62, -0.3]}>
        <boxGeometry args={[3.4, 0.84, 0.06]} />
        <meshPhysicalMaterial color="#9fc1d5" roughness={0.1} metalness={0.2} transparent opacity={0.32} depthWrite={false} />
      </mesh>
      <mesh position={[-0.8, 0.38, 0.8]}>
        <boxGeometry args={[1.35, 0.42, 0.58]} />
        <meshStandardMaterial color="#c9b28f" roughness={0.75} />
      </mesh>
      <mesh position={[-0.8, 0.24, 1.25]}>
        <boxGeometry args={[1.6, 0.1, 0.7]} />
        <meshStandardMaterial color="#3f372d" roughness={0.7} />
      </mesh>
      {[-0.55, -1.1].map((x) => (
        <mesh key={x} position={[x, 0.55, -0.24]}>
          <boxGeometry args={[0.4, 0.062, 0.04]} />
          <meshStandardMaterial color="#ffe2ae" emissive="#ffc57e" emissiveIntensity={1.8} />
        </mesh>
      ))}

      {/* Pool */}
      <mesh position={[2.1, 0.125, 3.25]}>
        <boxGeometry args={[2.5, 0.06, 1.6]} />
        <meshStandardMaterial color="#196c91" roughness={0.08} metalness={0.35} emissive="#1a94bf" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[2.1, 0.155, 3.25]}>
        <boxGeometry args={[2.34, 0.02, 1.44]} />
        <meshPhysicalMaterial color="#59c7e8" roughness={0.05} metalness={0.25} transparent opacity={0.52} />
      </mesh>
      <mesh position={[2.1, 0.16, 3.25]}>
        <pointLight intensity={4.5} distance={4} color="#69d0ef" decay={1.8} />
      </mesh>
      {[1.0, 2.0, 3.0].map((x) => (
        <group key={x} position={[x, 0.2, 3.46]}>
          <mesh>
            <boxGeometry args={[0.44, 0.08, 0.36]} />
            <meshStandardMaterial color="#e8e0d4" roughness={1} />
          </mesh>
          <mesh position={[0, 0.11, 0.17]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.42, 0.06, 0.3]} />
            <meshStandardMaterial color="#d7cfc2" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Arrival court trees and bollards */}
      {[-3.1, -2.25, 3.05, 3.9].map((x, i) => (
        <group key={x} position={[x, 0.1, 2.8 + (i % 2) * 0.25]}>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.05, 0.08, 0.86, 8]} />
            <meshStandardMaterial color="#574636" roughness={1} />
          </mesh>
          <mesh position={[0, 1.06, 0]}>
            <icosahedronGeometry args={[0.44 + (i % 2) * 0.1, 1]} />
            <meshStandardMaterial color={i % 2 ? "#617b66" : "#778d6f"} roughness={0.95} />
          </mesh>
        </group>
      ))}
      {[-3.9, -1.7, 0.4, 2.4, 4.5].map((x) => (
        <mesh key={x} position={[x, 0.22, 4.05]}>
          <cylinderGeometry args={[0.035, 0.045, 0.3, 8]} />
          <meshStandardMaterial color="#ffdca3" emissive="#ffc47c" emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Roof() {
  const top = BASE_Y + SHOWROOM_FLOORS * FH - 0.02;
  return (
    <group position={[0, top, 0]}>
      {/* Overhanging roof canopy */}
      <mesh position={[0, 0.14, 0.32]}>
        <boxGeometry args={[6.35, 0.16, 5.15]} />
        <meshStandardMaterial color="#23201c" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.235, 0.32]}>
        <boxGeometry args={[6.0, 0.035, 4.8]} />
        <meshStandardMaterial color="#ffe4b5" emissive="#ffc681" emissiveIntensity={1.8} />
      </mesh>
      {/* Glowing rim under canopy */}
      {[-3.08, 3.08].map((x) => (
        <mesh key={x} position={[x, 0.08, 0.32]}>
          <boxGeometry args={[0.055, 0.06, 4.9]} />
          <meshStandardMaterial color="#ffe5b8" emissive="#ffc681" emissiveIntensity={2.1} />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 2.84]}>
        <boxGeometry args={[6.1, 0.06, 0.055]} />
        <meshStandardMaterial color="#ffe5b8" emissive="#ffc681" emissiveIntensity={2.1} />
      </mesh>
      {/* Crown lantern */}
      <mesh position={[0, 0.58, -0.15]}>
        <boxGeometry args={[3.5, 0.68, 2.5]} />
        <meshPhysicalMaterial color="#8eaec3" roughness={0.14} metalness={0.25} transparent opacity={0.74} />
      </mesh>
      <mesh position={[0, 0.52, 0.92]}>
        <boxGeometry args={[2.2, 0.34, 0.05]} />
        <meshStandardMaterial color="#ffe5bb" emissive="#ffc681" emissiveIntensity={2.0} />
      </mesh>
      <mesh position={[0, 1.02, -0.15]}>
        <boxGeometry args={[3.9, 0.1, 2.9]} />
        <meshStandardMaterial color="#d7d0c4" roughness={0.45} metalness={0.2} />
      </mesh>
      {/* Signature gold blade */}
      <mesh position={[0.95, 1.5, -0.15]}>
        <boxGeometry args={[0.22, 1.4, 0.7]} />
        <meshStandardMaterial color="#c8a66a" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0.4, 1.42, -0.15]}>
        <boxGeometry args={[0.16, 0.95, 0.7]} />
        <meshStandardMaterial color="#b69152" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[-0.2, 1.55, -0.15]}>
        <cylinderGeometry args={[0.025, 0.04, 1.9, 8]} />
        <meshStandardMaterial color="#e9e2d7" roughness={0.35} metalness={0.4} />
      </mesh>
    </group>
  );
}

function Rig({
  activeFloor,
  pale,
}: {
  activeFloor: number;
  pale?: boolean;
}) {
  const size = useThree((s) => s.size);
  const aspect = size.width / Math.max(1, size.height);
  const distance = aspect < 0.82 ? 1.42 : aspect < 1.1 ? 1.2 : 1;
  const pos: [number, number, number] = [10.8 * distance, 8.2 + (distance - 1) * 2.2, 14.2 * distance];
  useFrame(({ camera }, delta) => {
    const k = 1 - Math.exp(-delta * 0.9);
    camera.position.x += (pos[0] - camera.position.x) * k;
    camera.position.y += (pos[1] - camera.position.y) * k;
    camera.position.z += (pos[2] - camera.position.z) * k;
  });
  return pale ? null : <OrbitControls makeDefault enablePan={false} enableZoom={false} minPolarAngle={1.05} maxPolarAngle={1.46} minAzimuthAngle={-0.25} maxAzimuthAngle={0.55} target={[0.2, BASE_Y + activeFloor * FH + 0.2, 0.2]} />;
}

function Scene({ activeFloor, onSelect, pale }: SceneProps) {
  return (
    <>
      <fog attach="fog" args={["#070707", 30, 70]} />
      <hemisphereLight args={["#fff8ee", "#26313c", 1.25]} />
      <directionalLight position={[8, 14, 10]} intensity={2.0} color="#fff1db" />
      <directionalLight position={[-9, 8, 4]} intensity={0.75} color="#9bc5f4" />
      <pointLight position={[0, 6, 10]} intensity={22} color="#ffd5a0" distance={26} decay={1.8} />
      <Lobby />
      {Array.from({ length: SHOWROOM_FLOORS }).map((_, index) => (
        <Floor key={index} index={index} active={index === activeFloor} onSelect={onSelect} />
      ))}
      <Roof />
      <Rig activeFloor={activeFloor} pale={pale} />
    </>
  );
}

export default function ShowroomScene(props: SceneProps) {
  return (
    <SceneGuard
      fallback={
        <ShowroomFallback activeFloor={props.activeFloor} onSelect={props.onSelect} />
      }
    >
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.6]}
          camera={{ position: [10.8, 8.2, 14.2], fov: 35, near: 0.1, far: 160 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onPointerMissed={() => {
            document.body.style.cursor = "";
          }}
        >
          <Scene {...props} />
        </Canvas>
      </Suspense>
    </SceneGuard>
  );
}