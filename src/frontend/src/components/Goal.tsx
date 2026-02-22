import { useBox } from '@react-three/cannon';
import { useEffect, useRef } from 'react';
import { useGameStore } from '../lib/gameStore';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Goal() {
  const { goalPosition } = useGameStore();
  const [ref, api] = useBox(() => ({
    mass: 0,
    position: [goalPosition.x + 0.5, 0.5, goalPosition.z + 0.5],
    args: [0.6, 0.6, 0.6],
  }));

  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    api.position.set(goalPosition.x + 0.5, 0.5, goalPosition.z + 0.5);
  }, [goalPosition, api]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
      meshRef.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} castShadow>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial
        color="#22c55e"
        emissive="#15803d"
        emissiveIntensity={0.4}
        roughness={0.2}
        metalness={0.7}
      />
    </mesh>
  );
}
