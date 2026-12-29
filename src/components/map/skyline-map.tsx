"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { KdProject } from "@/data/projects";

// OpenFreeMap Positron vector tiles, recoloured below with KD Sure's sky palette.
const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

type MapProps = {
  projects: KdProject[];
  selectedSlug: string | null;
  fitKey: string;
  onSelect: (slug: string) => void;
  /** When true (all sectors), show one grouped pin per sector instead of 31 overlapping project pins. */
  sectorView?: boolean;
  onSelectSector?: (sector: string) => void;
  className?: string;
};

function sectorCode(sector: string) {
  return sector === "Techzone 4" ? "T4" : sector.replace("Sector ", "S");
}

export default function SkylineMap({
  projects,
  selectedSlug,
  fitKey,
  onSelect,
  sectorView = false,
  onSelectSector,
  className = "",
}: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const onSelectRef = useRef(onSelect);
  const onSelectSectorRef = useRef(onSelectSector);
  const projectsRef = useRef(projects);
  const fitKeyRef = useRef(fitKey);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onSelectRef.current = onSelect;
    onSelectSectorRef.current = onSelectSector;
    projectsRef.current = projects;
    fitKeyRef.current = fitKey;
  }, [onSelect, onSelectSector, projects, fitKey]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    // Serve MapLibre's worker from /public so the bundle is not at the mercy of how a host rewrites worker chunks.
    maplibregl.setWorkerUrl("/maplibre-gl-worker.js");
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: [77.442, 28.607],
      zoom: 11.4,
      minZoom: 9.5,
      maxZoom: 16.5,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    map.on("style.load", () => {
      try {
        const layers = map.getStyle().layers ?? [];
        for (const layer of layers) {
          if (layer.type === "background") {
            map.setPaintProperty(layer.id, "background-color", "#e1f3fe");
          }
          if (layer.type === "fill" && layer["source-layer"] === "water") {
            map.setPaintProperty(layer.id, "fill-color", "#9bd8f6");
            map.setPaintProperty(layer.id, "fill-outline-color", "#7cc9ef");
          }
          if (layer.type === "fill-extrusion") {
            map.setPaintProperty(layer.id, "fill-extrusion-color", "#bfe2f6");
            map.setPaintProperty(layer.id, "fill-extrusion-opacity", 0.45);
          }
          if (layer.type === "symbol") {
            map.setPaintProperty(layer.id, "text-color", "#31566f");
            map.setPaintProperty(layer.id, "text-halo-color", "#f8fcff");
          }
        }
      } catch {
        // If an upstream style changes, keep the default Positron paint rather than blocking the map.
      }
      setReady(true);
    });
    mapRef.current = map;
    return () => {
      for (const marker of markersRef.current) marker.remove();
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Recreate pins whenever the visible projects, view mode or selection changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    for (const marker of markersRef.current) marker.remove();
    markersRef.current = [];

    if (sectorView) {
      const groups = new Map<string, { lat: number; lng: number; count: number }>();
      for (const project of projects) {
        const group = groups.get(project.sector);
        if (group) {
          group.lat += project.lat;
          group.lng += project.lng;
          group.count += 1;
        } else {
          groups.set(project.sector, { lat: project.lat, lng: project.lng, count: 1 });
        }
      }
      for (const [sector, group] of groups) {
        const centerLat = group.lat / group.count;
        const centerLng = group.lng / group.count;
        const element = document.createElement("button");
        element.type = "button";
        element.className = "kd-map-pin is-sector";
        element.setAttribute("aria-label", `Show ${group.count} projects in ${sector}`);
        const label = document.createElement("span");
        label.textContent = sectorCode(sector);
        const count = document.createElement("i");
        count.className = "pin-count";
        count.textContent = String(group.count);
        element.append(label, count);
        element.addEventListener("click", (event) => {
          event.stopPropagation();
          onSelectSectorRef.current?.(sector);
        });
        const marker = new maplibregl.Marker({ element, anchor: "bottom" })
          .setLngLat([centerLng, centerLat])
          .addTo(map);
        markersRef.current.push(marker);
      }
      return;
    }

    for (const project of projects) {
      const element = document.createElement("button");
      element.type = "button";
      element.className = `kd-map-pin ${selectedSlug === project.slug ? "is-active" : ""}`;
      element.setAttribute("aria-label", `Show ${project.name} in ${project.sector}`);
      const label = document.createElement("span");
      label.textContent = sectorCode(project.sector);
      element.appendChild(label);
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        onSelectRef.current(project.slug);
      });
      const marker = new maplibregl.Marker({ element, anchor: "bottom" })
        .setLngLat([project.lng, project.lat])
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [projects, selectedSlug, ready, sectorView]);

  // Move to the selected project.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || !selectedSlug) return;
    const project = projectsRef.current.find((p) => p.slug === selectedSlug);
    if (!project) return;
    map.flyTo({
      center: [project.lng, project.lat],
      zoom: 13.4,
      speed: 0.85,
      curve: 1.3,
      essential: true,
    });
  }, [selectedSlug, ready]);

  // Fit the map to whichever sector is selected in the sidebar.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const shown = projectsRef.current;
    if (shown.length === 0) return;
    const bounds = new maplibregl.LngLatBounds();
    for (const p of shown) bounds.extend([p.lng, p.lat]);
    const isAll = fitKey.startsWith("all");
    map.fitBounds(bounds, {
      padding: isAll ? 52 : 76,
      maxZoom: isAll ? 12.3 : 13.5,
      duration: 900,
    });
  }, [fitKey, ready]);

  return (
    <div className={`relative overflow-hidden bg-skysoft ${className}`}>
      <div
        ref={containerRef}
        className="h-full w-full"
        role="application"
        aria-label="Interactive map of KD Sure projects across Noida and Greater Noida West"
      />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_rgba(10,65,100,0.12)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-skysoft/70 to-transparent" />
    </div>
  );
}