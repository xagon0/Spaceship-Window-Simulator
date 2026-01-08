import * as THREE from 'three';
import { WINDOW_FRAME } from '../../config/constants';
import type { WindowConfig } from '../../types';

interface WindowFrameProps {
  windowConfig: WindowConfig;
  zPosition: number;
}

export function WindowFrame({ windowConfig, zPosition }: WindowFrameProps) {
  const { position, dimensions } = windowConfig;
  const halfWidth = dimensions.width / 2;
  const halfHeight = dimensions.height / 2;

  return (
    <>
      <mesh position={[position.x - halfWidth - WINDOW_FRAME.OFFSET, position.y, zPosition - WINDOW_FRAME.Z_OFFSET]}>
        <planeGeometry args={[WINDOW_FRAME.THICKNESS, dimensions.height + WINDOW_FRAME.THICKNESS]} />
        <meshBasicMaterial color={WINDOW_FRAME.COLOR} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[position.x + halfWidth + WINDOW_FRAME.OFFSET, position.y, zPosition - WINDOW_FRAME.Z_OFFSET]}>
        <planeGeometry args={[WINDOW_FRAME.THICKNESS, dimensions.height + WINDOW_FRAME.THICKNESS]} />
        <meshBasicMaterial color={WINDOW_FRAME.COLOR} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[position.x, position.y + halfHeight + WINDOW_FRAME.OFFSET, zPosition - WINDOW_FRAME.Z_OFFSET]}>
        <planeGeometry args={[dimensions.width + WINDOW_FRAME.THICKNESS, WINDOW_FRAME.THICKNESS]} />
        <meshBasicMaterial color={WINDOW_FRAME.COLOR} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[position.x, position.y - halfHeight - WINDOW_FRAME.OFFSET, zPosition - WINDOW_FRAME.Z_OFFSET]}>
        <planeGeometry args={[dimensions.width + WINDOW_FRAME.THICKNESS, WINDOW_FRAME.THICKNESS]} />
        <meshBasicMaterial color={WINDOW_FRAME.COLOR} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
