"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Center,
  Environment,
  Lightformer,
  ContactShadows,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/kenworth.glb";
const TARGET: [number, number, number] = [0, 1.8, 0];

function Turntable({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

function StudioLights() {
  return (
    <Environment
      files="/hdri/warehouse-with-lights.hdr"
      frames={1}
      resolution={256}
    >
      <Lightformer
        form="circle"
        intensity={0.7}
        rotation-x={Math.PI / 2}
        position={[0, 5, 0]}
        scale={[15, 15, 15]}
      />
    </Environment>
  );
}

function Vehicle() {
  const { scene } = useGLTF(MODEL_URL);
  return (
    <Center disableY>
      <primitive object={scene} />
    </Center>
  );
}

function ResponsiveCamera() {
  const camera = useThree((s) => s.camera);
  const { width, height } = useThree((s) => s.size);

  useEffect(() => {
    const aspect = width / height;
    // ვერტიკალური ეკრანი (მობაილი, ვერტიკალური ტაბლეტი) → კამერა შორს
    const distance = aspect < 0.9 ? 2.2 : 1;
    camera.position.set(10 * distance, 4 * distance, 10 * distance);
    camera.lookAt(...TARGET);
  }, [width, height, camera]);

  return null;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [10, 4, 10], fov: 40 }} dpr={[1, 1.75]}>
      <ResponsiveCamera />
      <Suspense fallback={null}>
        <Turntable>
          <Vehicle />
        </Turntable>
        <ContactShadows position={[0, 0, 0]} scale={14} blur={2} far={4} />
        <StudioLights />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);
