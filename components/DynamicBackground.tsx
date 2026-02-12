import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PorscheColor } from '../constants';

const ParticleField = () => {
  const ref = useRef<THREE.Points>(null!);
  const count = 2000;

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#F5C400"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.3}
        />
      </Points>
    </group>
  );
};

const CaymanModel = ({ color }: { color: string }) => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={[1.5, -0.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
        {/* Main Body */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[4, 0.8, 1.8]} />
          <MeshDistortMaterial
            color={color}
            speed={1}
            distort={0.1}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>

        {/* Cockpit */}
        <mesh position={[-0.2, 0.9, 0]}>
          <boxGeometry args={[1.8, 0.6, 1.4]} />
          <meshStandardMaterial color="#222" roughness={0} metalness={1} />
        </mesh>

        {/* Wheels */}
        {[[-1.2, 0, 0.9], [1.2, 0, 0.9], [-1.2, 0, -0.9], [1.2, 0, -0.9]].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
            <meshStandardMaterial color="#111" roughness={0.5} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

interface DynamicBackgroundProps {
  selectedColor?: PorscheColor;
}

const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ selectedColor }) => {
  const colorHex = selectedColor?.hex || "#F5C400";

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-porsche-dark to-[#000000]">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <ParticleField />
        <CaymanModel color={colorHex} />
      </Canvas>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
    </div>
  );
};

export default DynamicBackground;
