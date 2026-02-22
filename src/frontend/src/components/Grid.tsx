import { usePlane } from '@react-three/cannon';
import * as THREE from 'three';

export function Grid() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [4.5, -0.01, 4.5],
  }));

  const gridSize = 10;
  const tileSize = 1;

  return (
    <group>
      {/* Ground plane */}
      <mesh ref={ref as any} receiveShadow position={[4.5, -0.01, 4.5]}>
        <planeGeometry args={[gridSize, gridSize]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Grid tiles */}
      {Array.from({ length: gridSize }).map((_, x) =>
        Array.from({ length: gridSize }).map((_, z) => (
          <mesh
            key={`${x}-${z}`}
            position={[x + 0.5, 0, z + 0.5]}
            receiveShadow
          >
            <boxGeometry args={[tileSize - 0.05, 0.05, tileSize - 0.05]} />
            <meshStandardMaterial
              color={(x + z) % 2 === 0 ? '#334155' : '#475569'}
              roughness={0.8}
            />
          </mesh>
        ))
      )}
    </group>
  );
}
