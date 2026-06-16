"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* -- 3D model -------------------------------------------- */
function IronManModel({ 
  isHovered,
  onLoad
}: { 
  isHovered: boolean;
  onLoad: () => void;
}) {
  const { scene } = useGLTF("/models/ironman.glb");
  const groupRef = useRef<THREE.Group>(null!);
  const { size } = useThree();

  // Trigger onLoad once scene is loaded
  useEffect(() => {
    onLoad();
  }, [onLoad]);

  // Optimize material traversal to run once on load
  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat.isMeshStandardMaterial) {
            mat.envMapIntensity = 1.4;
          }
        }
      }
    });
  }, [scene]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const speed = isHovered ? 0.15 : 0.35;
    groupRef.current.rotation.y += delta * speed;
  });

  // Calculate responsive scale and Y position based on canvas aspect ratio
  const aspect = size.width / size.height;
  let scale = 1.35;
  let positionY = -1.05;

  if (aspect < 1) {
    // Portrait mode (mobile / narrow containers)
    scale = 1.15 * aspect;
    scale = Math.max(0.85, Math.min(1.15, scale));
    positionY = -0.85;
  } else {
    // Landscape mode (desktop / wide containers)
    scale = 1.35;
    positionY = -1.05;
  }

  return (
    <group ref={groupRef} dispose={null}>
      <primitive
        object={scene}
        scale={scale}
        position={[0, positionY, 0]}
      />
      {/* Arc reactor point light inside the group so it rotates and scales with the model */}
      <pointLight 
        position={[0, positionY + 0.86 * scale, 0.73 * scale]} 
        intensity={2.8} 
        color="#80c8ff" 
        distance={4} 
        decay={2} 
      />
      {/* Dynamic contact shadow at the feet of the suit */}
      <ContactShadows
        position={[0, positionY - 0.02, 0]}
        opacity={0.55}
        scale={6 * (scale / 2.2)}
        blur={2.5}
        far={3}
        color="#000000"
      />
    </group>
  );
}

/* -- loading fallback ------------------------------------ */
function Loader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-transparent">
      <div className="relative h-16 w-16">
        <div
          className="absolute inset-0 rounded-full border border-accent/30 animate-spin"
          style={{ borderTopColor: "var(--accent)", animationDuration: "1s" }}
        />
        <div
          className="absolute inset-2 rounded-full border border-accent/20 animate-spin"
          style={{
            borderBottomColor: "var(--accent)",
            animationDuration: "1.5s",
            animationDirection: "reverse",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(201,152,31,0.9)]" />
        </div>
      </div>
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 animate-pulse">
        Loading suit…
      </p>
    </div>
  );
}

/* -- main exported component ----------------------------- */
export function IronManViewer() {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className="relative w-full h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* HUD overlays */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* corner brackets */}
        <svg className="absolute left-4 top-4 text-accent" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M 1 11 L 1 1 L 11 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
        </svg>
        <svg className="absolute right-4 top-4 text-accent" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M 11 1 L 21 1 L 21 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
        </svg>
        <svg className="absolute left-4 bottom-4 text-accent" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M 1 11 L 1 21 L 11 21" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
        </svg>
        <svg className="absolute right-4 bottom-4 text-accent" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M 11 21 L 21 21 L 21 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
        </svg>

        {/* top status */}
        <div className="absolute left-1/2 top-4 -translate-x-1/2 flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(201,152,31,0.9)]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent">
            Mark LXXXV // Online
          </span>
        </div>

        {/* bottom drag hint */}
        <div
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
            Drag to rotate
          </span>
        </div>

        {/* scan-line shimmer */}
        <div
          className="absolute inset-x-0 top-0 h-full"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(201,152,31,0.012) 3px, rgba(201,152,31,0.012) 4px)",
          }}
        />
      </div>

      {/* Three.js canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 0.1, 4.8], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.25} />

        {/* key light — warm golden */}
        <directionalLight
          position={[3, 6, 4]}
          intensity={2.8}
          color="#f0c060"
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        {/* fill light — cool blue rim */}
        <directionalLight position={[-4, 2, -3]} intensity={1.2} color="#4080ff" />
        {/* bottom bounce */}
        <pointLight position={[0, -2, 2]} intensity={0.6} color="#c9981f" />

        <Suspense fallback={null}>
          <IronManModel isHovered={isHovered} onLoad={() => setIsLoaded(true)} />
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={10}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.6}
          rotateSpeed={0.7}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {/* loading overlay */}
      {!isLoaded && <Loader />}
    </div>
  );
}

// preload
useGLTF.preload("/models/ironman.glb");
