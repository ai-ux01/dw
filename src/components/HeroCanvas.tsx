"use client";

import dynamic from "next/dynamic";

const Scene3D = dynamic(
  () =>
    import("@/components/canvas/Scene3D").then((m) => ({ default: m.Scene3D })),
  { ssr: false, loading: () => <HeroCanvasPlaceholder /> },
);

function HeroCanvasPlaceholder() {
  return (
    <div className="absolute inset-0 flex h-full w-full items-center justify-center bg-transparent">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 animate-pulse rounded-full border border-teal-400/35" />
        <div className="absolute inset-2 animate-pulse rounded-full border border-teal-400/18 [animation-delay:150ms]" />
      </div>
    </div>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-[2] min-h-[100dvh] w-full bg-transparent">
      <Scene3D />
    </div>
  );
}
