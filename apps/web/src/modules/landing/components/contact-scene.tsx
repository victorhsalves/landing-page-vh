import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Mesh } from "three";
import { useReducedMotion } from "../../../shared/hooks/use-reduced-motion";
import { supportsWebGL } from "../../../shared/lib/webgl";

function Knot({ reduced }: { reduced: boolean }) {
  const mesh = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!mesh.current || reduced) return;
    mesh.current.rotation.x += delta * 0.2;
    mesh.current.rotation.y += delta * 0.3;
  });

  return (
    <mesh ref={mesh}>
      <torusKnotGeometry args={[1.1, 0.32, 180, 24]} />
      <meshStandardMaterial
        color="#00e676"
        emissive="#00e676"
        emissiveIntensity={0.35}
        metalness={0.4}
        roughness={0.3}
        wireframe
      />
    </mesh>
  );
}

export function ContactScene() {
  const reduced = useReducedMotion();
  const [available] = useState(supportsWebGL);

  if (!available) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 3, 4]} intensity={50} color="#1affa1" />
      <Knot reduced={reduced} />
    </Canvas>
  );
}
