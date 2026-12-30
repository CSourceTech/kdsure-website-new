"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/** A soft, generated ambient pad for the showroom and interior tour. No audio file required. */
export function useAmbientSound() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const suspendTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (suspendTimer.current) window.clearTimeout(suspendTimer.current);
      const ctx = ctxRef.current;
      ctxRef.current = null;
      masterRef.current = null;
      if (ctx) void ctx.close().catch(() => undefined);
    };
  }, []);

  const build = useCallback(() => {
    const Ctor =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    filter.Q.value = 0.4;
    filter.connect(master);
    master.connect(ctx.destination);

    const notes: Array<[number, number, OscillatorType]> = [
      [73.42, 0.22, "sine"],
      [110, 0.2, "sine"],
      [164.81, 0.11, "triangle"],
      [220, 0.08, "sine"],
      [329.63, 0.035, "sine"],
    ];
    for (const [freq, level, type] of notes) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 8;
      const gain = ctx.createGain();
      gain.gain.value = level;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
    }

    // Slow filter drift makes the pad feel like air rather than a static chord.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.065;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    ctxRef.current = ctx;
    masterRef.current = master;
    return { ctx, master };
  }, []);

  const toggle = useCallback(() => {
    const existing = ctxRef.current;
    const master = masterRef.current;
    if (on) {
      if (master && existing) {
        master.gain.cancelScheduledValues(existing.currentTime);
        master.gain.setTargetAtTime(0.0001, existing.currentTime, 0.18);
      }
      setOn(false);
      suspendTimer.current = window.setTimeout(() => {
        if (ctxRef.current && ctxRef.current.state === "running") {
          void ctxRef.current.suspend().catch(() => undefined);
        }
      }, 900);
      return;
    }

    if (suspendTimer.current) window.clearTimeout(suspendTimer.current);
    const pair = existing && master ? { ctx: existing, master } : build();
    if (!pair) return;
    const { ctx, master: gain } = pair;
    void ctx
      .resume()
      .then(() => {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0.085, ctx.currentTime, 0.35);
        setOn(true);
      })
      .catch(() => undefined);
  }, [build, on]);

  return { on, toggle };
}

export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggle = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
      return;
    }
    const node = ref.current;
    if (!node) return;
    void node.requestFullscreen?.().catch(() => undefined);
  }, [ref]);

  return { isFullscreen, toggle };
}