"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

type Crystal = {
  position: [number, number, number];
  scale: number;
  geometry: "icosahedron" | "octahedron" | "dodecahedron";
  color: string;
  speed: number;
  rotationFactor: number;
};

const PALETTE = ["#60a5fa", "#a855f7", "#22d3ee", "#c084fc"];

function makeCrystals(count: number): Crystal[] {
  const geometries: Crystal["geometry"][] = ["icosahedron", "octahedron", "dodecahedron"];
  const crystals: Crystal[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 4.5 + (i % 3) * 1.8;
    crystals.push({
      position: [
        Math.cos(angle) * radius + (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 6,
        Math.sin(angle) * radius - 3 + (Math.random() - 0.5) * 2,
      ],
      scale: 0.6 + Math.random() * 1.1,
      geometry: geometries[i % geometries.length],
      color: PALETTE[i % PALETTE.length],
      speed: 0.6 + Math.random() * 0.8,
      rotationFactor: 0.15 + Math.random() * 0.25,
    });
  }
  return crystals;
}

function CrystalMesh({ crystal, index }: { crystal: Crystal; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * crystal.rotationFactor;
    meshRef.current.rotation.y = t * crystal.rotationFactor * 0.7;
  });

  const geometryNode = useMemo(() => {
    switch (crystal.geometry) {
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[1, 0]} />;
      default:
        return <icosahedronGeometry args={[1, 0]} />;
    }
  }, [crystal.geometry]);

  return (
    <Float
      speed={crystal.speed}
      rotationIntensity={0.4}
      floatIntensity={1.4}
      floatingRange={[-0.4, 0.4]}
    >
      <mesh
        ref={meshRef}
        position={crystal.position}
        scale={crystal.scale}
        key={index}
      >
        {geometryNode}
        <MeshTransmissionMaterial
          color={crystal.color}
          thickness={1.2}
          roughness={0.05}
          transmission={1}
          ior={1.4}
          chromaticAberration={0.04}
          anisotropy={0.3}
          distortion={0.15}
          distortionScale={0.3}
          temporalDistortion={0.1}
          clearcoat={1}
          attenuationColor={crystal.color}
          attenuationDistance={2.5}
        />
      </mesh>
    </Float>
  );
}

function Rig({ mobile }: { mobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.035;
    const targetX = mobile ? 0 : pointer.y * 0.15;
    const targetY = mobile ? 0 : pointer.x * 0.25;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.03
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      mobile ? 0 : pointer.x * 0.6,
      0.02
    );
    void targetY;
  });

  const crystals = useMemo(() => makeCrystals(mobile ? 5 : 9), [mobile]);

  return (
    <group ref={groupRef}>
      {crystals.map((crystal, i) => (
        <CrystalMesh crystal={crystal} index={i} key={i} />
      ))}
    </group>
  );
}

export function CrystalField({ mobile }: { mobile: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 8, 5]} intensity={40} color="#60a5fa" />
      <pointLight position={[-10, -5, -5]} intensity={30} color="#a855f7" />
      <pointLight position={[0, 10, -10]} intensity={25} color="#22d3ee" />

      <Environment preset="city" environmentIntensity={0.6} />

      <Sparkles
        count={mobile ? 60 : 140}
        scale={[20, 12, 14]}
        size={2}
        speed={0.25}
        opacity={0.5}
        color="#93c5fd"
      />

      <Rig mobile={mobile} />

      {!mobile && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.6}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.15} darkness={0.6} />
        </EffectComposer>
      )}
    </>
  );
}
