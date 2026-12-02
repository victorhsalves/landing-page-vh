import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Group, Mesh } from "three";
import { useReducedMotion } from "../../../shared/hooks/use-reduced-motion";
import { supportsWebGL } from "../../../shared/lib/webgl";
import { heroPointer } from "./hero-pointer";

function Core({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);
  const ring = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    const pivot = group.current;
    if (!pivot || reduced) return;
    const targetY = heroPointer.x * 0.7;
    const targetX = -heroPointer.y * 0.45;
    pivot.rotation.y += (targetY - pivot.rotation.y) * 0.12;
    pivot.rotation.x += (targetX - pivot.rotation.x) * 0.12;
    if (ring.current) ring.current.rotation.z += delta * 0.25;
  });

  return (
    <group ref={group}>
      <Float
        speed={reduced ? 0 : 1.4}
        rotationIntensity={reduced ? 0 : 0.6}
        floatIntensity={reduced ? 0 : 1}
      >
        <mesh>
          <icosahedronGeometry args={[1.25, 2]} />
          <MeshDistortMaterial
            color="#00e676"
            distort={0.38}
            speed={reduced ? 0 : 1.8}
            roughness={0.15}
            metalness={0.7}
          />
        </mesh>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial
            color="#1affa1"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[2.3, 0.01, 16, 220]} />
        <meshBasicMaterial color="#00e676" transparent opacity={0.7} />
      </mesh>
      <Sparkles
        count={70}
        scale={[6, 4, 4]}
        size={2.2}
        speed={reduced ? 0 : 0.4}
        color="#1affa1"
        opacity={0.8}
      />
    </group>
  );
}

export function HeroScene() {
  const reduced = useReducedMotion();
  const [available] = useState(supportsWebGL);

  if (!available) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={40} color="#00e676" />
      <pointLight position={[-3, -2, 2]} intensity={30} color="#1affa1" />
      <Core reduced={reduced} />
    </Canvas>
  );
}
