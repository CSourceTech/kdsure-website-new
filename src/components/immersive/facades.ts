"use client";

import { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Realistic facade textures built from KD Sure's own project photography and
 * graded to one shared palette (champagne stone, warm lit windows, sky-blue glass).
 */
export const FACADES = [
  { key: "ivory", url: "/scenes/facade-ivory.jpg" },
  { key: "amber", url: "/scenes/facade-amber.jpg" },
  { key: "glass", url: "/scenes/facade-glass.jpg" },
  { key: "aqua", url: "/scenes/facade-aqua.jpg" },
] as const;

export type FacadeKey = (typeof FACADES)[number]["key"];

export const FACADE_URLS = FACADES.map((facade) => facade.url);

export const FACADE_ASPECT = 640 / 1024;

export function facadeUrl(key: FacadeKey) {
  return `/scenes/facade-${key}.jpg`;
}

export function useFacadeTextures() {
  const loaded = useLoader(THREE.TextureLoader, FACADE_URLS as string[]);
  return useMemo(() => {
    const list = Array.isArray(loaded) ? loaded : [loaded];
    return list.map((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      return texture;
    });
  }, [loaded]);
}

export type FacadeMaterialConfig = {
  tileHeight?: number;
  tint?: string;
  roughness?: number;
  metalness?: number;
  emissiveIntensity?: number;
  offsetY?: number;
};

/**
 * Six-material array (BoxGeometry order) for a tower volume. The same tile
 * height is used everywhere so every building shares one floor rhythm.
 */
export function createFacadeMaterials(
  base: THREE.Texture,
  width: number,
  height: number,
  depth: number,
  config: FacadeMaterialConfig = {},
) {
  const {
    tileHeight = 7.2,
    tint = "#fffaf2",
    roughness = 0.48,
    metalness = 0.16,
    emissiveIntensity = 0.1,
    offsetY = 0,
  } = config;

  const image = base.image as { width?: number; height?: number } | undefined;
  const aspect = image?.width && image?.height ? image.width / image.height : FACADE_ASPECT;
  const repeatY = Math.max(1, height / tileHeight);

  const make = (faceWidth: number) => {
    const map = base.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    const repeatX = faceWidth / (tileHeight * aspect);
    map.repeat.set(repeatX, repeatY);
    map.offset.set(repeatX < 1 ? (1 - repeatX) / 2 : 0, offsetY);
    map.needsUpdate = true;
    return new THREE.MeshStandardMaterial({
      map,
      color: tint,
      roughness,
      metalness,
      emissive: new THREE.Color("#ffd3a1"),
      emissiveMap: map,
      emissiveIntensity,
    });
  };

  const side = make(depth);
  const front = make(width);
  const cap = new THREE.MeshStandardMaterial({ color: "#d9cdb8", roughness: 0.6, metalness: 0.1 });
  // +x, -x, +y, -y, +z, -z
  return [side, side, cap, cap, front, front];
}

export function disposeFacadeMaterials(materials: THREE.Material[]) {
  materials.forEach((material) => {
    if (material instanceof THREE.MeshStandardMaterial) {
      material.map?.dispose();
      material.emissiveMap?.dispose();
    }
    material.dispose();
  });
}
