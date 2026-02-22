import { useBox } from '@react-three/cannon';

interface WallProps {
  position: { x: number; z: number };
}

export function Wall({ position }: WallProps) {
  const [ref] = useBox(() => ({
    mass: 0,
    position: [position.x + 0.5, 0.5, position.z + 0.5],
    args: [0.9, 1, 0.9],
  }));

  return (
    <mesh ref={ref as any} castShadow receiveShadow>
      <boxGeometry args={[0.9, 1, 0.9]} />
      <meshStandardMaterial
        color="#64748b"
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  );
}
