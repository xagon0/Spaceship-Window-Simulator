import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useWindowBounds } from '../../hooks/useWindowBounds';
import { WINDOW_FRAME } from '../../config/constants';
import type { RoomConfig, WindowConfig } from '../../types';

interface FalseWallProps {
  roomConfig: RoomConfig;
  windowConfig: WindowConfig;
}

export function FalseWall({ roomConfig, windowConfig }: FalseWallProps) {
  const { width, height, falseWallDepth, windowWallOpacity } = roomConfig;
  const bounds = useWindowBounds(windowConfig);

  const bottomHeight = bounds.bottom;
  const topHeight = height - bounds.top;
  const leftWidth = bounds.left;
  const rightWidth = width - bounds.right;
  const sideHeight = windowConfig.dimensions.height;

  const framePoints: [number, number, number][] = [
    [bounds.left, bounds.bottom, falseWallDepth + 0.01],
    [bounds.right, bounds.bottom, falseWallDepth + 0.01],
    [bounds.right, bounds.top, falseWallDepth + 0.01],
    [bounds.left, bounds.top, falseWallDepth + 0.01],
    [bounds.left, bounds.bottom, falseWallDepth + 0.01],
  ];

  return (
    <group>
      {bottomHeight > 0 && (
        <mesh position={[width / 2, bottomHeight / 2, falseWallDepth]}>
          <planeGeometry args={[width, bottomHeight]} />
          <meshBasicMaterial color="#6b5b4f" side={THREE.DoubleSide} transparent opacity={windowWallOpacity} />
        </mesh>
      )}

      {topHeight > 0 && (
        <mesh position={[width / 2, bounds.top + topHeight / 2, falseWallDepth]}>
          <planeGeometry args={[width, topHeight]} />
          <meshBasicMaterial color="#6b5b4f" side={THREE.DoubleSide} transparent opacity={windowWallOpacity} />
        </mesh>
      )}

      {leftWidth > 0 && (
        <mesh position={[leftWidth / 2, windowConfig.position.y, falseWallDepth]}>
          <planeGeometry args={[leftWidth, sideHeight]} />
          <meshBasicMaterial color="#6b5b4f" side={THREE.DoubleSide} transparent opacity={windowWallOpacity} />
        </mesh>
      )}

      {rightWidth > 0 && (
        <mesh position={[bounds.right + rightWidth / 2, windowConfig.position.y, falseWallDepth]}>
          <planeGeometry args={[rightWidth, sideHeight]} />
          <meshBasicMaterial color="#6b5b4f" side={THREE.DoubleSide} transparent opacity={windowWallOpacity} />
        </mesh>
      )}

      <Line points={framePoints} color={WINDOW_FRAME.COLOR} lineWidth={3} />
    </group>
  );
}
