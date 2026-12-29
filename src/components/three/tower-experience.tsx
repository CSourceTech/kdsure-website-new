"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Flame,
  PanelsTopLeft,
  Sparkles,
  Sun,
} from "lucide-react";
import { whatsappHref } from "@/lib/contact";

const DEMO_FLOORS = 24;
const FLOOR_H = 0.56;

type OrbitLike = {
  target: THREE.Vector3;
  update: () => void;
};

function CameraRig({
  position,
  target,
  trigger,
}: {
  position: [number, number, number];
  target: [number, number, number];
  trigger: string;
}) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as unknown as OrbitLike | null;
  const active = useRef(true);
  const goalPosition = useRef(new THREE.Vector3(...position));
  const goalTarget = useRef(new THREE.Vector3(...target));

  useEffect(() => {
    goalPosition.current.set(...position);
    goalTarget.current.set(...target);
    active.current = true;
    // position/target are derived from trigger; updating only when the view changes lets the user take over afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  useFrame((_, delta) => {
    if (!active.current || !controls) return;
    const k = 1 - Math.exp(-delta * 3.2);
    camera.position.lerp(goalPosition.current, k);
    controls.target.lerp(goalTarget.current, k);
    controls.update();
    if (
      camera.position.distanceTo(goalPosition.current) < 0.035 &&
      controls.target.distanceTo(goalTarget.current) < 0.035
    ) {
      active.current = false;
    }
  });

  return null;
}

/* ------------------------------------------------------------------ */
/* Tower                                                               */
/* ------------------------------------------------------------------ */

function ActiveUnits() {
  const units: Array<[number, number, string]> = [
    [-1.25, 1.25, "#dff4ff"],
    [1.25, 1.25, "#9bd8f7"],
    [-1.25, -1.25, "#ffc56b"],
    [1.25, -1.25, "#b8e3fa"],
  ];
  return (
    <group position={[0, 0.24, 0]}>
      {units.map(([x, z, color], index) => (
        <mesh key={index} position={[x, 0, z]}>
          <boxGeometry args={[1.4, 0.22, 1.4]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.72, 0.46, 0.72]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>
    </group>
  );
}

function InteractiveFloor({
  index,
  activeFloor,
  onSelect,
}: {
  index: number;
  activeFloor: number;
  onSelect: (floor: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const isActive = index === activeFloor;
  const isAbove = index > activeFloor;

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 6);
    const goalX = isActive ? 0.8 : 0;
    const goalS = isActive ? 1.045 : hovered ? 1.018 : 1;
    g.position.x += (goalX - g.position.x) * k;
    const nextScale = g.scale.x + (goalS - g.scale.x) * k;
    g.scale.setScalar(nextScale);
  });

  const glassOpacity = isAbove ? 0.075 : isActive ? 0.5 : 0.24;
  const glassColor = isActive ? "#39b7f2" : hovered ? "#8fd9fb" : "#c5e8fa";
  const slabColor = isActive ? "#0a9bea" : hovered ? "#65c7f5" : "#f8fcff";

  return (
    <group
      ref={group}
      position={[-1.5, index * FLOOR_H + 0.55, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh>
        <boxGeometry args={[4.7, 0.115, 4.7]} />
        <meshStandardMaterial color={slabColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[4.26, 0.44, 4.26]} />
        <meshPhysicalMaterial
          color={glassColor}
          roughness={0.08}
          metalness={0.12}
          clearcoat={0.6}
          transparent
          opacity={glassOpacity}
          depthWrite={false}
        />
      </mesh>
      {isActive ? <ActiveUnits /> : null}
    </group>
  );
}

function TwinTower() {
  const floors = 19;
  return (
    <group position={[2.5, 0.55, -0.5]}>
      {Array.from({ length: floors }).map((_, i) => (
        <group key={i} position={[0, i * FLOOR_H, 0]}>
          <mesh>
            <boxGeometry args={[4.1, 0.11, 4.1]} />
            <meshStandardMaterial color="#f4fbff" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[3.7, 0.43, 3.7]} />
            <meshPhysicalMaterial
              color="#9dd8f3"
              roughness={0.1}
              metalness={0.12}
              transparent
              opacity={i > 14 ? 0.24 : 0.16}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, floors * FLOOR_H + 0.2, 0]}>
        <boxGeometry args={[2.6, 0.42, 2.6]} />
        <meshStandardMaterial color="#ffc56b" roughness={0.55} />
      </mesh>
      <mesh position={[0.7, floors * FLOOR_H + 1.15, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 1.8, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
    </group>
  );
}

function Podium() {
  return (
    <group position={[0.45, 0, 0]}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[11.8, 0.9, 6.4]} />
        <meshStandardMaterial color="#f4fbff" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.62, 2.25]}>
        <boxGeometry args={[9.4, 0.14, 2.2]} />
        <meshStandardMaterial color="#b6e5fb" roughness={0.4} />
      </mesh>
      {/* pool */}
      <mesh position={[-0.8, 0.56, 2.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.0, 1.3]} />
        <meshStandardMaterial color="#26aee8" roughness={0.15} metalness={0.2} />
      </mesh>
      {/* trees */}
      {[
        [-4.2, 2.1, 1.0],
        [4.4, 2.0, 0.8],
        [3.8, 2.3, 0.7],
        [-2.4, 2.3, 0.75],
      ].map(([x, z, s], i) => (
        <group key={i} position={[x, 0.5, z]}>
          <mesh position={[0, 0.25 * s, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.6 * s, 6]} />
            <meshStandardMaterial color="#866246" roughness={1} />
          </mesh>
          <mesh position={[0, 0.75 * s, 0]}>
            <icosahedronGeometry args={[0.48 * s, 1]} />
            <meshStandardMaterial color="#7aa88a" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function TowerScene({
  activeFloor,
  onSelect,
}: {
  activeFloor: number;
  onSelect: (floor: number) => void;
}) {
  const size = useThree((state) => state.size);
  const aspect = size.width / Math.max(1, size.height);
  const distance = aspect < 0.8 ? 1.95 : aspect < 1.05 ? 1.6 : aspect < 1.4 ? 1.25 : 1;
  const targetY = activeFloor * FLOOR_H + 2.0;
  const camY = 7.4 + activeFloor * 0.2 + (distance - 1) * 5.2;
  return (
    <>
      <fog attach="fog" args={["#cfefff", 26, 65]} />
      <hemisphereLight args={["#f4fcff", "#84bdd8", 1.1]} />
      <directionalLight position={[9, 16, 9]} intensity={2.1} color="#fff4df" />
      <directionalLight position={[-8, 8, -9]} intensity={0.65} color="#92d7ff" />
      <Podium />
      {Array.from({ length: DEMO_FLOORS }).map((_, i) => (
        <InteractiveFloor
          key={i}
          index={i}
          activeFloor={activeFloor}
          onSelect={onSelect}
        />
      ))}
      <TwinTower />
      {/* Ground plate */}
      <mesh position={[0, -0.46, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[34, 48]} />
        <meshStandardMaterial color="#d7effc" roughness={1} />
      </mesh>
      <CameraRig
        position={[13.5 * distance, camY, 14.4 * distance]}
        target={[0.2, targetY, 0]}
        trigger={`tower:${activeFloor}:${distance.toFixed(2)}`}
      />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={10}
        maxDistance={34}
        minPolarAngle={0.7}
        maxPolarAngle={Math.PI / 2.06}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Interior                                                            */
/* ------------------------------------------------------------------ */

function Curtains({ open }: { open: boolean }) {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-delta * 4);
    const l = left.current;
    const r = right.current;
    if (!l || !r) return;
    const goalScale = open ? 0.34 : 1;
    const goalX = open ? 2.82 : 1.02;
    l.scale.x += (goalScale - l.scale.x) * k;
    r.scale.x += (goalScale - r.scale.x) * k;
    l.position.x += (-goalX - l.position.x) * k;
    r.position.x += (goalX - r.position.x) * k;
  });

  return (
    <group>
      <mesh ref={left} position={[-1.02, 2.35, -3.82]}>
        <boxGeometry args={[2.08, 2.9, 0.08]} />
        <meshStandardMaterial color="#f3eee5" roughness={1} />
      </mesh>
      <mesh ref={right} position={[1.02, 2.35, -3.82]}>
        <boxGeometry args={[2.08, 2.9, 0.08]} />
        <meshStandardMaterial color="#f3eee5" roughness={1} />
      </mesh>
      <mesh position={[0, 3.86, -3.54]}>
        <boxGeometry args={[6.2, 0.07, 0.07]} />
        <meshStandardMaterial color="#31475a" roughness={0.5} />
      </mesh>
    </group>
  );
}

function Fireplace() {
  const light = useRef<THREE.PointLight>(null);
  const flame = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (light.current) light.current.intensity = 7.5 + Math.sin(t * 9) * 1.4 + Math.sin(t * 23) * 0.6;
    if (flame.current) {
      flame.current.scale.y = 1 + Math.sin(t * 11) * 0.1;
      flame.current.scale.x = 1 + Math.sin(t * 7.5 + 1) * 0.06;
    }
  });
  return (
    <group position={[-4.82, 0, -0.7]}>
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[0.34, 2.5, 3.3]} />
        <meshStandardMaterial color="#223b4f" roughness={0.7} />
      </mesh>
      <mesh position={[0.19, 0.75, 0]}>
        <boxGeometry args={[0.05, 0.9, 1.5]} />
        <meshStandardMaterial color="#0e1d2a" roughness={0.8} />
      </mesh>
      <mesh ref={flame} position={[0.23, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.05, 0.62]} />
        <meshBasicMaterial color="#ffad42" transparent opacity={0.95} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.235, 0.42, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.7, 0.26]} />
        <meshBasicMaterial color="#ffe3a3" transparent opacity={0.95} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.26, 2.56, 0]}>
        <boxGeometry args={[0.12, 0.12, 3.5]} />
        <meshStandardMaterial color="#e6d3b9" roughness={0.6} />
      </mesh>
      <mesh position={[0.21, 1.54, 0.75]}>
        <boxGeometry args={[0.08, 0.16, 0.08]} />
        <meshStandardMaterial color="#d3b787" roughness={0.4} />
      </mesh>
      <mesh position={[0.21, 1.54, -0.75]}>
        <boxGeometry args={[0.08, 0.16, 0.08]} />
        <meshStandardMaterial color="#d3b787" roughness={0.4} />
      </mesh>
      <mesh position={[0.35, 0.3, 0]}>
        <boxGeometry args={[0.28, 0.06, 2.4]} />
        <meshStandardMaterial color="#324a5e" roughness={0.8} />
      </mesh>
      <pointLight ref={light} position={[1.0, 0.85, 0]} color="#ffab5e" intensity={8} distance={7} decay={1.6} />
    </group>
  );
}

function Sofa() {
  return (
    <group position={[2.85, 0, -1.65]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[3.3, 0.42, 1.15]} />
        <meshStandardMaterial color="#e6ddd0" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.86, -0.48]}>
        <boxGeometry args={[3.3, 0.92, 0.24]} />
        <meshStandardMaterial color="#eae2d6" roughness={0.95} />
      </mesh>
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 0.66, 0]}>
          <boxGeometry args={[0.22, 0.62, 1.12]} />
          <meshStandardMaterial color="#dfd5c7" roughness={0.95} />
        </mesh>
      ))}
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.72, 0.06]}>
          <boxGeometry args={[1.42, 0.17, 0.86]} />
          <meshStandardMaterial color="#f1ebe0" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0.45, 0.98, -0.33]} rotation={[0.15, 0, 0.08]}>
        <boxGeometry args={[0.52, 0.5, 0.16]} />
        <meshStandardMaterial color="#e4b77d" roughness={1} />
      </mesh>
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 0.18, 0]}>
          <boxGeometry args={[0.08, 0.36, 0.08]} />
          <meshStandardMaterial color="#4c3426" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Armchair() {
  return (
    <group position={[-1.55, 0, 0.65]} rotation={[0, -Math.PI / 2.2, 0]}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.95, 0.36, 0.92]} />
        <meshStandardMaterial color="#ba7352" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.82, -0.38]}>
        <boxGeometry args={[0.95, 0.78, 0.2]} />
        <meshStandardMaterial color="#c17b5a" roughness={0.95} />
      </mesh>
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 0.64, 0]}>
          <boxGeometry args={[0.16, 0.5, 0.9]} />
          <meshStandardMaterial color="#ad6748" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.65, 0.04]}>
        <boxGeometry args={[0.74, 0.15, 0.72]} />
        <meshStandardMaterial color="#d8a380" roughness={1} />
      </mesh>
      {[-0.36, 0.36].map((x) =>
        [-0.34, 0.34].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.11, z]}>
            <boxGeometry args={[0.07, 0.22, 0.07]} />
            <meshStandardMaterial color="#4c3426" roughness={0.7} />
          </mesh>
        )),
      )}
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[0.05, 0, -1.15]}>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[1.55, 0.08, 0.85]} />
        <meshStandardMaterial color="#7c583e" roughness={0.55} />
      </mesh>
      {[-0.62, 0.62].map((x) =>
        [-0.3, 0.3].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.21, z]}>
            <boxGeometry args={[0.07, 0.42, 0.07]} />
            <meshStandardMaterial color="#2e4658" roughness={0.5} metalness={0.2} />
          </mesh>
        )),
      )}
      <mesh position={[0.16, 0.52, 0.05]}>
        <boxGeometry args={[0.34, 0.06, 0.26]} />
        <meshStandardMaterial color="#2c546b" roughness={0.7} />
      </mesh>
      <mesh position={[-0.25, 0.55, -0.08]}>
        <cylinderGeometry args={[0.07, 0.09, 0.2, 12]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Plant() {
  return (
    <group position={[4.1, 0, -3.25]}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.24, 0.3, 0.6, 16]} />
        <meshStandardMaterial color="#e7e1d8" roughness={0.9} />
      </mesh>
      {Array.from({ length: 7 }).map((_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        const h = 1.05 + (i % 3) * 0.28;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.26, h, Math.sin(angle) * 0.26]}
            rotation={[0.45 * Math.sin(angle), angle, 0.5 * Math.cos(angle)]}
            scale={[0.34, 0.8, 0.12]}
          >
            <sphereGeometry args={[0.5, 12, 10]} />
            <meshStandardMaterial color={i % 2 ? "#4f7f68" : "#629176"} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

function FloorLamp() {
  return (
    <group position={[3.8, 0, 0.8]}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 0.06, 20]} />
        <meshStandardMaterial color="#263e51" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 2.4, 10]} />
        <meshStandardMaterial color="#263e51" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 2.55, 0]}>
        <cylinderGeometry args={[0.3, 0.42, 0.42, 24, 1, true]} />
        <meshStandardMaterial color="#fff4df" emissive="#ffd89a" emissiveIntensity={1.6} side={THREE.DoubleSide} roughness={0.8} />
      </mesh>
      <pointLight position={[0, 2.45, 0]} color="#ffdcae" intensity={7} distance={6} decay={1.7} />
    </group>
  );
}

function LivingRoom({ curtainsOpen, fireView }: { curtainsOpen: boolean; fireView: boolean }) {
  return (
    <group>
      {/* Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#c5a07d" roughness={0.86} />
      </mesh>
      {/* Rug */}
      <mesh position={[0.35, 0.012, -0.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.6, 3.4]} />
        <meshStandardMaterial color="#eee7dc" roughness={1} />
      </mesh>
      <mesh position={[0.35, 0.016, -0.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.62, 48]} />
        <meshStandardMaterial color="#b9cbd4" roughness={1} />
      </mesh>

      {/* Back wall around the window */}
      <mesh position={[-3.5, 2.1, -4.05]}>
        <boxGeometry args={[3.0, 4.2, 0.22]} />
        <meshStandardMaterial color="#eff5f4" roughness={0.95} />
      </mesh>
      <mesh position={[3.5, 2.1, -4.05]}>
        <boxGeometry args={[3.0, 4.2, 0.22]} />
        <meshStandardMaterial color="#eff5f4" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.55, -4.05]}>
        <boxGeometry args={[4.0, 1.1, 0.22]} />
        <meshStandardMaterial color="#eff5f4" roughness={0.95} />
      </mesh>
      <mesh position={[0, 3.85, -4.05]}>
        <boxGeometry args={[4.0, 0.7, 0.22]} />
        <meshStandardMaterial color="#eff5f4" roughness={0.95} />
      </mesh>
      {/* Window frame */}
      <mesh position={[0, 1.12, -3.93]}>
        <boxGeometry args={[4.2, 0.08, 0.2]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.52, -3.93]}>
        <boxGeometry args={[4.2, 0.08, 0.2]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      {[-2.06, 2.06, 0].map((x) => (
        <mesh key={x} position={[x, 2.32, -3.93]}>
          <boxGeometry args={[0.07, 2.44, 0.2]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
      ))}

      {/* Side walls */}
      <mesh position={[-5.05, 2.1, 0]}>
        <boxGeometry args={[0.22, 4.2, 8.2]} />
        <meshStandardMaterial color="#edf3f3" roughness={0.95} />
      </mesh>
      <mesh position={[5.05, 2.1, 0]}>
        <boxGeometry args={[0.22, 4.2, 8.2]} />
        <meshStandardMaterial color="#edf3f3" roughness={0.95} />
      </mesh>
      {/* Ceiling */}
      <mesh position={[0, 4.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10.1, 8.2]} />
        <meshStandardMaterial color="#f8fbfb" roughness={1} />
      </mesh>
      {/* Skirting */}
      <mesh position={[0, 0.08, -3.92]}>
        <boxGeometry args={[10, 0.16, 0.06]} />
        <meshStandardMaterial color="#ffffff" roughness={0.55} />
      </mesh>

      {/* Distant skyline outside the window */}
      <group position={[0, 0, -11]}>
        {[
          [-3.1, 3.4, 1.2, 4.0],
          [-1.5, 2.7, 1.0, 2.7],
          [0.1, 4.2, 1.3, 4.9],
          [1.7, 2.9, 0.9, 3.2],
          [3.2, 3.8, 1.2, 4.4],
          [4.4, 2.4, 1.0, 2.5],
        ].map(([x, h, w, y], i) => (
          <mesh key={i} position={[x, y, (i % 2) * -1.6]}>
            <boxGeometry args={[w, h, 1.1]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#7ec5e9" : i % 2 === 0 ? "#b9e1f5" : "#e8f6fd"} roughness={0.5} />
          </mesh>
        ))}
      </group>

      <Curtains open={curtainsOpen} />
      <Sofa />
      <Armchair />
      <CoffeeTable />
      <Plant />
      <FloorLamp />
      <Fireplace />

      {/* Warm ceiling light */}
      <pointLight position={[0, 3.8, 1]} intensity={6} color="#ffe7c7" distance={10} decay={1.8} />
      {fireView ? <pointLight position={[-2.6, 1.6, 0.2]} intensity={3.5} color="#ffb060" distance={5} /> : null}
    </group>
  );
}

const INTERIOR_VIEWS: Record<
  "living" | "fire" | "window",
  { label: string; icon: typeof Eye; position: [number, number, number]; target: [number, number, number] }
> = {
  living: {
    label: "Living room",
    icon: Eye,
    position: [4.3, 2.3, 3.7],
    target: [-0.55, 1.3, -1.2],
  },
  fire: {
    label: "By the fire",
    icon: Flame,
    position: [-0.2, 1.55, 2.25],
    target: [-4.7, 0.95, -0.8],
  },
  window: {
    label: "Window view",
    icon: Sun,
    position: [0.15, 2.0, 2.65],
    target: [0.15, 2.05, -4.2],
  },
};

function InteriorScene({
  view,
  curtainsOpen,
}: {
  view: "living" | "fire" | "window";
  curtainsOpen: boolean;
}) {
  const preset = INTERIOR_VIEWS[view];
  return (
    <>
      <hemisphereLight args={["#fffaf2", "#c2a98e", 1.15]} />
      <directionalLight position={[5, 7, 5]} intensity={1.5} color="#fff3dd" />
      <LivingRoom curtainsOpen={curtainsOpen} fireView={view === "fire"} />
      <CameraRig
        position={preset.position}
        target={preset.target}
        trigger={`interior:${view}:${curtainsOpen ? "open" : "closed"}`}
      />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        enableZoom={false}
        minDistance={1.4}
        maxDistance={7.5}
        minPolarAngle={0.92}
        maxPolarAngle={1.68}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Experience shell                                                    */
/* ------------------------------------------------------------------ */

type Mode = "tower" | "interior";
type View = "living" | "fire" | "window";

export default function TowerExperience({
  projectName,
  sector,
  configs,
}: {
  projectName: string;
  sector: string;
  configs: string[];
}) {
  const [mode, setMode] = useState<Mode>("tower");
  const [floor, setFloor] = useState(13);
  const [curtainsOpen, setCurtainsOpen] = useState(true);
  const [view, setView] = useState<View>("living");
  
  const demoMessage = useMemo(
    () =>
      `Hi KD Sure, I'm looking at ${projectName} in ${sector}. I explored the 3D tower demo on your website. Please share the actual floor plans, available floors, prices and payment plan.`,
    [projectName, sector],
  );

  return (
    <div className="relative overflow-hidden border border-line bg-[radial-gradient(ellipse_65%_60%_at_72%_14%,rgba(255,204,128,0.5),transparent_65%),linear-gradient(180deg,#a8dbf8_0%,#d9f2ff_52%,#effaff_100%)]">
      <div className="relative h-[610px] sm:h-[660px] lg:h-[700px]">
        <Canvas
          key={mode}
          dpr={[1, 1.65]}
          camera={{
            position: mode === "tower" ? [13.5, 7.6, 14.4] : INTERIOR_VIEWS.living.position,
            fov: mode === "tower" ? 38 : 55,
            near: 0.1,
            far: 180,
          }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="!absolute !inset-0"
        >
          {mode === "tower" ? (
            <TowerScene activeFloor={floor} onSelect={setFloor} />
          ) : (
            <InteriorScene view={view} curtainsOpen={curtainsOpen} />
          )}
        </Canvas>

        {/* Top bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-5">
          <div className="glass-dark pointer-events-auto max-w-[15rem] px-3.5 py-3 sm:max-w-xs">
            <p className="label-mono text-[0.55rem] text-sky-200">
              {mode === "tower" ? `Tower concept · Floor ${floor + 1} / ${DEMO_FLOORS}` : "Sample 3 BHK · interior"}
            </p>
            <p className="mt-1.5 truncate font-display text-sm font-bold text-white">{projectName}</p>
            <p className="mt-0.5 text-[0.68rem] text-white/65">{sector}</p>
          </div>
          <span className="glass-dark hidden px-3 py-2 text-center font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.1em] text-white/75 sm:block">
            Representative 3D demo
            <br />
            Not the sanctioned plan
          </span>
        </div>

        {/* Tower controls */}
        {mode === "tower" ? (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
              <div className="glass pointer-events-auto w-full max-w-sm p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="label-mono text-[0.56rem] text-azure-deep">Selected floor · demo</p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-ink">
                      Floor {floor + 1}
                      <span className="ml-1 font-sans text-sm font-medium text-muted">/ {DEMO_FLOORS}</span>
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setFloor((f) => Math.max(0, f - 1))}
                      className="grid size-10 place-items-center border border-line bg-white text-ink transition-colors hover:border-azure"
                      aria-label="Floor below"
                    >
                      <ChevronDown className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFloor((f) => Math.min(DEMO_FLOORS - 1, f + 1))}
                      className="grid size-10 place-items-center border border-line bg-white text-ink transition-colors hover:border-azure"
                      aria-label="Floor above"
                    >
                      <ChevronUp className="size-4" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={DEMO_FLOORS - 1}
                  value={floor}
                  onChange={(event) => setFloor(Number(event.target.value))}
                  className="mt-3 w-full"
                  aria-label="Choose a demo floor"
                />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="bg-skysoft px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.09em] text-azure-deep">
                    Published configs: {configs.join(" · ")}
                  </span>
                  <span className="text-[0.68rem] text-muted">Availability &amp; layout on request</span>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setView("living");
                      setCurtainsOpen(true);
                      setMode("interior");
                    }}
                    className="btn btn-primary flex-1 !min-h-[2.6rem] !px-3 !text-xs"
                  >
                    Step inside a sample home
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                  <a
                    href={whatsappHref(demoMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline !min-h-[2.6rem] !px-3 !text-xs"
                  >
                    Ask for real plans
                  </a>
                </div>
              </div>
              <p className="glass-dark pointer-events-none hidden px-3 py-2 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/75 lg:block">
                Drag to orbit · Tap a floor
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-x-0 top-20 hidden justify-center px-4 sm:top-24 sm:flex">
              <span className="glass px-3 py-2 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-ink">
                Drag to look around · Sample layout
              </span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <div className="glass pointer-events-auto mx-auto flex max-w-3xl flex-col gap-3 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(INTERIOR_VIEWS) as View[]).map((key) => {
                      const item = INTERIOR_VIEWS[key];
                      const Icon = item.icon;
                      const active = view === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setView(key)}
                          className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-ink bg-ink text-white"
                              : "border-line bg-white/80 text-ink hover:border-azure"
                          }`}
                        >
                          <Icon className="size-3.5" aria-hidden="true" />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCurtainsOpen((v) => !v)}
                      className="btn btn-azure !min-h-[2.35rem] !px-3.5 !text-xs"
                      aria-pressed={curtainsOpen}
                    >
                      <PanelsTopLeft className="size-3.5" aria-hidden="true" />
                      {curtainsOpen ? "Close curtains" : "Open curtains"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("tower")}
                      className="btn btn-outline !min-h-[2.35rem] !px-3.5 !text-xs"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      Back to tower
                    </button>
                  </div>
                </div>
                <p className="flex items-start gap-2 text-[0.68rem] leading-relaxed text-muted">
                  <Sparkles className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
                  A representative 3 &amp; 4 BHK concept interior for demonstration. Room sizes, fittings,
                  views and layouts vary by project and unit. Request the sanctioned plan before deciding.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}