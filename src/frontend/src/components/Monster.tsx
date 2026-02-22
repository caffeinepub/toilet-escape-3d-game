import { useBox } from '@react-three/cannon';
import { useEffect, useRef } from 'react';
import { useGameStore } from '../lib/gameStore';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Monster() {
  const { monsterPosition } = useGameStore();
  const [ref, api] = useBox(() => ({
    mass: 1,
    position: [monsterPosition.x + 0.5, 0.5, monsterPosition.z + 0.5],
    args: [0.6, 0.6, 0.6],
  }));

  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    api.position.set(monsterPosition.x + 0.5, 0.5, monsterPosition.z + 0.5);
  }, [monsterPosition, api]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <mesh ref={ref as any} castShadow>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial
        color="#ef4444"
        emissive="#991b1b"
        emissiveIntensity={0.5}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  );
}
