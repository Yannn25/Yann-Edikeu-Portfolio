"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FallbackCrown = () => (
  <div className="w-24 h-24 border-4 border-dashed border-gray-500 rounded-full animate-[spin_10s_linear_infinite] flex items-center justify-center">
    <div className="w-16 h-16 border-2 border-dotted border-gray-400 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
  </div>
);

// Dynamic import of the Canvas wrapper with SSR disabled
const Scene = dynamic(() => import("./CrownCanvas"), {
  ssr: false,
  loading: () => <FallbackCrown />,
});

export function CrownLoader() {
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    // Check for reduced motion and basic WebGL support
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      hasWebGL = false;
    }

    if (!prefersReducedMotion && hasWebGL) {
      setShouldRender3D(true);
    }
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center relative min-h-[200px]">
      {shouldRender3D ? <Scene /> : <FallbackCrown />}
    </div>
  );
}
