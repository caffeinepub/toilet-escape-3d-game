import { useBox } from '@react-three/cannon';
import { useEffect, useRef } from 'react';
import { useGameStore } from '../lib/gameStore';
import * as THREE from 'three';

export function Player() {
  const { playerPosition, movePlayer, gameStatus } = useGameStore();
  const [ref, api] = useBox(() => ({
    mass: 1,
    position: [playerPosition.x + 0.5, 0.5, playerPosition.z + 0.5],
    args: [0.6, 0.6, 0.6],
  }));

  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    api.position.set(playerPosition.x + 0.5, 0.5, playerPosition.z + 0.5);
  }, [playerPosition, api]);

  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameStatus !== 'playing') return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
          e.preventDefault();
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, gameStatus]);

  return (
    <mesh ref={ref as any} castShadow>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial
        color="#3b82f6"
        emissive="#1e40af"
        emissiveIntensity={0.3}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  );
}
