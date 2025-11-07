"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * High-fidelity 3D spiral spinner tuned to match the provided image.
 * - diagonal tilt
 * - compact, glossy lime-green material with emissive glow
 * - subtle environment reflections
 * - slow compound rotation so the coil reads as 3D
 *
 * Usage: drop <SpiralSpinner /> into a React/Next.js page. Requires
 * - three
 * - @react-three/fiber
 * - @react-three/drei
 *
 * Optional: add @react-three/postprocessing for Bloom.
 */

function SpiralMesh() {
  const ref = useRef<THREE.Mesh | null>(null);

  // Build a compact spiral path that is already slanted (so rotating it looks correct)
  const curve = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const turns = 1.5; // how many revolutions (1.25 matches the single-loop look)
    const segments = 820; // smoothness
    const majorRadius = 1.05; // radius from center to tube center
    const rise = 1.2; // how much it rises over the loop (small -> looks ring-like)

    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      const theta = u * Math.PI * 4 * turns; // angle around

      // Base circular ring
      const cx = Math.cos(theta) * majorRadius;
      const cz = Math.sin(theta) * majorRadius;

      // small oscillation to give a twisted spiral-like profile (matches image ridges)
      const ripple = Math.sin(theta * 3) * 0.02;

      // move the path slightly along a diagonal vector while we go around
      const dx = cx + Math.sin(theta * 0.5) * 0.06 + u * rise * 0.6;
      const dy = Math.cos(theta * 1) * 0.03 + u * rise - 0.08; // slightly off-center vertical
      const dz = cz + ripple;

      points.push(new THREE.Vector3(dx, dy, dz));
    }

    return new THREE.CatmullRomCurve3(points);
  }, []);

  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 1024, 0.18, 36, false), [curve]);

  // compound rotation so it reads diagonal and 3D
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -0.9, 0.02);
    ref.current.rotation.y += 0.0065; // slow spin
    ref.current.rotation.z += 0.0025;
  });

  return (
    <mesh ref={ref} geometry={geometry} position={[0, 0, 0]}>
      <meshPhysicalMaterial
        attach="material"
        color={new THREE.Color("#b5ff2a")}
        emissive={new THREE.Color("#9fff22")}
        emissiveIntensity={0.9}
        metalness={0.9}
        roughness={0.12}
        clearcoat={1}
        clearcoatRoughness={0.05}
        reflectivity={0.8}
      />
    </mesh>
  );
}

export default function SpiralSpinner() {
  return (
    <div style={{ background: "#AEF31F" }} className=" flex items-center justify-center">
      <div style={{ width: 200, height: 137 }}>
        <Canvas camera={{ position: [0, 0, 3.8], fov: 48 }}>
          {/* subtle ambient + fill lights for the glossy highlight */}
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[-3, 2, 2]} intensity={0.6} />
          <pointLight position={[3, -2, -2]} intensity={0.25} />

          <SpiralMesh />

          {/* studio environment for crisp reflections */}
          <Environment preset="studio" />

          {/* optional controls for debugging - remove in production */}
          <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
        </Canvas>
      </div>
    </div>
  );
}
