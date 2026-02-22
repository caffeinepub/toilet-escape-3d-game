import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { OrbitControls } from '@react-three/drei';
import { useGameStore } from '../lib/gameStore';
import { Grid } from './Grid';
import { Player } from './Player';
import { Monster } from './Monster';
import { Goal } from './Goal';
import { Wall } from './Wall';

export function GameScene() {
  const { camera } = useThree();
  const { walls } = useGameStore();
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    camera.position.set(5, 12, 5);
    camera.lookAt(4.5, 0, 4.5);
  }, [camera]);

  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.target.set(4.5, 0, 4.5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <pointLight position={[5, 8, 5]} intensity={0.3} color="#a78bfa" />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={8}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.5}
        target={[4.5, 0, 4.5]}
      />

      <Physics gravity={[0, -30, 0]}>
        <Grid />
        <Player />
        <Monster />
        <Goal />
        {walls.map((wall, index) => (
          <Wall key={index} position={wall} />
        ))}
      </Physics>
    </>
  );
}
