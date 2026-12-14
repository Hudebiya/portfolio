import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, RoundedBox } from '@react-three/drei';

function GlassMaterial({ isMobile }) {
  if (isMobile) {
    return (
      <meshPhysicalMaterial
        color="#dbeafe"
        roughness={0.16}
        metalness={0.08}
        clearcoat={1}
        clearcoatRoughness={0.12}
      />
    );
  }

  return (
    <MeshTransmissionMaterial
      color="#e0e7ff"
      samples={6}
      resolution={128}
      transmission={1}
      roughness={0.14}
      thickness={0.8}
      ior={1.2}
      chromaticAberration={0.06}
    />
  );
}

function GlassComposition({ isMobile }) {
  const groupRef = useRef(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetX = pointer.y * 0.12;
    const targetY = pointer.x * 0.16 + state.clock.elapsedTime * 0.08;
    const smoothing = Math.min(1, delta * 2);

    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * smoothing;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * smoothing;
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[-2.5, 1.5, 1]} intensity={3} color="#6366f1" />
      <pointLight position={[2.5, -0.5, 1.5]} intensity={3} color="#06b6d4" />
      <pointLight position={[0, 2.5, -1]} intensity={2.5} color="#a855f7" />

      {!isMobile && (
        <>
          <mesh position={[-1.45, 0.95, -1.5]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={2} />
          </mesh>
          <mesh position={[1.45, 0.65, -1.8]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0.15, -1.35, -1.7]}>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2} />
          </mesh>
        </>
      )}

      <group ref={groupRef}>
        <Float speed={1.1} floatIntensity={0.12} rotationIntensity={0.18}>
          <RoundedBox
            args={[1.6, 1.6, 1.6]}
            radius={0.2}
            smoothness={4}
            rotation={[0.45, 0.55, 0.25]}
          >
            <GlassMaterial isMobile={isMobile} />
          </RoundedBox>
        </Float>

        {!isMobile && (
          <>
            <Float speed={0.9} floatIntensity={0.16} rotationIntensity={0.22}>
              <mesh position={[-1.18, 0.65, -0.15]} scale={0.34}>
                <icosahedronGeometry args={[1, 1]} />
                <GlassMaterial isMobile={false} />
              </mesh>
            </Float>
            <Float speed={1} floatIntensity={0.14} rotationIntensity={0.2}>
              <mesh position={[1.15, -0.62, 0.1]}>
                <torusGeometry args={[0.32, 0.11, 16, 48]} />
                <GlassMaterial isMobile={false} />
              </mesh>
            </Float>
          </>
        )}
      </group>
    </>
  );
}

export default function HeroGlass() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const updateIsMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', updateIsMobile);
    return () => window.removeEventListener('resize', updateIsMobile);
  }, []);

  return (
    <Canvas
      aria-label="Floating 3D glass shapes"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
    >
      <GlassComposition isMobile={isMobile} />
    </Canvas>
  );
}
