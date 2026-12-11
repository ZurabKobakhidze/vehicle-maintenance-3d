"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

const MODEL_URL = "/models/kenworth.glb";

function Vehicle() {
  const { scene } = useGLTF(MODEL_URL);
  return <primitive object={scene} />;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [10, 4, 10], fov: 40 }} dpr={[1, 1.75]}>
      <Suspense fallback={null}>
        <Vehicle />
        <Environment preset="warehouse" />
      </Suspense>
      <OrbitControls target={[0, 1.8, 0]} enablePan={false} />
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);