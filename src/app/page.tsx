import Scene from "@/components/Scene";

export default function Home() {
  return (
    <main className="relative h-svh w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,#26262b_0%,#0a0a0b_70%)]">
      {/* ფენა 1: უკანა ტექსტი */}
        <div className="absolute inset-0">
        <Scene />
      </div>

      {/* ფენა 3: UI */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-center md:p-12">
        <h2 className="text-2xl font-medium md:text-4xl">
          3D Vehicle Maintenance
        </h2>
        <p className="mt-2 text-sm text-zinc-400 md:text-base">
          Drag to rotate
        </p>
      </div>
    </main>
  );
}
