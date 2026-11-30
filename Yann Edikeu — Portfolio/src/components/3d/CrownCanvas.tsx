"use client";

import { Canvas } from "@react-three/fiber";
import CrownScene from "./CrownScene";

export default function CrownCanvas({
  color,
  spin,
  scrollDriven = false,
  onReady,
}: {
  color?: string;
  spin?: number;
  scrollDriven?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.16, 4.5], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      flat
      onCreated={() => onReady?.()}
      style={{ width: "100%", height: "100%" }}
    >
      <CrownScene color={color} spin={spin} scrollDriven={scrollDriven} />
    </Canvas>
  );
}
