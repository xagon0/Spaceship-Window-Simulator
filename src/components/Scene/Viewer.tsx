import { Html } from '@react-three/drei';
import type { Vector3D } from '../../types';

interface ViewerProps {
  position: Vector3D;
  showLabel?: boolean;
}

export function Viewer({ position, showLabel = true }: ViewerProps) {
  return (
    <group position={[position.x, position.y, position.z]}>
      {/* Eye sphere */}
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#00aaff" emissive="#0066aa" emissiveIntensity={0.5} />
      </mesh>

      {/* Direction indicator (looking towards back wall) */}
      <mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#00aaff" />
      </mesh>

      {/* Label */}
      {showLabel && (
        <Html position={[0, 0.4, 0]} center>
          <div
            style={{
              background: 'rgba(0, 170, 255, 0.9)',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontFamily: 'sans-serif',
              whiteSpace: 'nowrap',
            }}
          >
            Viewer
          </div>
        </Html>
      )}
    </group>
  );
}
