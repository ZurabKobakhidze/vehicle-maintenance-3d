"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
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
        intensity={1}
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

const FLOOR_RADIUS = 8; // სატვირთოს ტრიალის წრე ~4.5-ია, ამიტომ გადასვლა მის გარეთ იწყება

function Floor() {
  // ფოტოს ნაცვლად: რადიალური გრადიენტი, კოდით დახატული 2D canvas-ზე
  const fade = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D canvas is not supported");

    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, "white"); // ცენტრი: სრულად ხილული
    gradient.addColorStop(0.4, "white");
    gradient.addColorStop(1, "black"); // კიდე: სრულად გამჭვირვალე
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => () => fade.dispose(), [fade]);

  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} renderOrder={-1}>
      <circleGeometry args={[FLOOR_RADIUS, 64]} />
      <meshBasicMaterial
        color="#26262b"
        alphaMap={fade}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [10, 4, 10], fov: 40 }} dpr={[1, 1.75]}>
      <ResponsiveCamera />
      <Suspense fallback={null}>
        <Turntable>
          <Vehicle />
        </Turntable>
        <Floor />
        <ContactShadows position={[0, 0, 0]} scale={14} blur={1} far={10} />
        <StudioLights />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);
