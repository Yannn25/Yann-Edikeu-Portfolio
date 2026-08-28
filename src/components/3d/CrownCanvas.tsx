"use client";

import { Canvas } from "@react-three/fiber";
import CrownScene from "./CrownScene";

export default function CrownCanvas() {
  return (
    <Canvas camera={{ position: [0, 2, 4], fov: 50 }} style={{ width: '100%', height: '100%' }}>
      <CrownScene />
    </Canvas>
  );
}
