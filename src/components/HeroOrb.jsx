import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';

function Orb() {
  const groupRef = useRef(null);
  const { pointer, viewport } = useThree();
  const scale = Math.min(1.3, viewport.width * 0.42, viewport.height * 0.42);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.x +=
      (pointer.y * 0.16 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08 - groupRef.current.rotation.x) *
      Math.min(1, delta * 3);
    groupRef.current.rotation.y +=
      (pointer.x * 0.16 + state.clock.elapsedTime * 0.12 - groupRef.current.rotation.y) *
      Math.min(1, delta * 3);
  });

  return (
    <group ref={groupRef} scale={scale}>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#6366f1"
          emissive="#a855f7"
          emissiveIntensity={0.45}
          roughness={0.24}
          metalness={0.2}
          distort={0.38}
          speed={1.4}
        />
      </mesh>
    </group>
  );
}

export default function HeroOrb() {
  return (
    <Canvas
      aria-label="Slowly rotating, distorted 3D orb"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2} color="#06b6d4" />
      <pointLight position={[-3, -2, 3]} intensity={1.5} color="#a855f7" />
      <Orb />
    </Canvas>
  );
}
