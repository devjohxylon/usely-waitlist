"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const GlobeScene = dynamic(() => import("./GlobeScene").then((m) => m.GlobeScene), {
  ssr: false,
  loading: () => (
    <div
      className="fixed inset-0 z-0 flex items-center justify-center bg-black"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div className="h-32 w-32 animate-pulse rounded-full border-2 border-white/20 bg-white/5" />
    </div>
  ),
});

export function Globe() {
  return (
    <div
      className="fixed inset-0 z-0 bg-black"
      style={{ width: "100vw", height: "100vh" }}
      aria-label="Spinning 3D Earth with storm clouds"
    >
      <GlobeScene />
    </div>
  );
}
