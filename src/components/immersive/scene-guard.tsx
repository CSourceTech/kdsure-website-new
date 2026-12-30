"use client";

import { Component, type ReactNode, useSyncExternalStore } from "react";

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const lose = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

let cachedSupport: boolean | null = null;

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  if (cachedSupport === null) cachedSupport = canUseWebGL();
  return cachedSupport;
}

function getServerSnapshot() {
  return false;
}

/**
 * Only mounts the WebGL scene when the browser can actually create a context.
 * Without this, a blocked or unavailable GPU makes R3F throw and takes the
 * page down with it. The static fallback keeps every route usable.
 */
export function SceneGuard({
  fallback,
  children,
}: {
  fallback: ReactNode;
  children: ReactNode;
}) {
  // Server/hydration render matches the fallback, then the client snapshot
  // switches to the live scene once WebGL is confirmed.
  const supported = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!supported) return <>{fallback}</>;
  return <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>;
}
