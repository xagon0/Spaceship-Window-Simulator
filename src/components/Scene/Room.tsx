import type { RoomConfig } from '../../types';

interface RoomProps {
  config: RoomConfig;
}

export function Room({ config }: RoomProps) {
  const { width, depth, height } = config;
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const halfHeight = height / 2;

  // Room centered at (width/2, height/2, depth/2) so floor is at y=0
  const centerX = halfWidth;
  const centerY = halfHeight;
  const centerZ = halfDepth;

  return (
    <group>
      {/* Floor */}
      <mesh position={[centerX, 0, centerZ]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[centerX, height, centerZ]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* Left wall (x = 0) */}
      <mesh position={[0, centerY, centerZ]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#5a5a5a" />
      </mesh>

      {/* Right wall (x = width) */}
      <mesh position={[width, centerY, centerZ]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#5a5a5a" />
      </mesh>

      {/* Front wall (z = 0, where viewer enters) */}
      <mesh position={[centerX, centerY, 0]} rotation={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#4d4d4d" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
