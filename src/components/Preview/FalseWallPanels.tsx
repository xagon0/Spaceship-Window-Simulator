import * as THREE from 'three';
import { getLightedColor } from '../../utils/colors';
import { COLORS } from '../../config/constants';
import type { RoomConfig } from '../../types';
import type { WindowBounds } from '../../hooks/useWindowBounds';

interface FalseWallPanelsProps {
  room: RoomConfig;
  bounds: WindowBounds;
}

export function FalseWallPanels({ room, bounds }: FalseWallPanelsProps) {
  const centerX = room.width / 2;
  const color = getLightedColor(COLORS.FALSE_WALL_RGB, room.roomLightLevel);

  return (
    <>
      {bounds.bottom > 0 && (
        <mesh position={[centerX, bounds.bottom / 2, room.falseWallDepth]}>
          <planeGeometry args={[room.width, bounds.bottom]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} />
        </mesh>
      )}

      {room.height - bounds.top > 0 && (
        <mesh position={[centerX, bounds.top + (room.height - bounds.top) / 2, room.falseWallDepth]}>
          <planeGeometry args={[room.width, room.height - bounds.top]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} />
        </mesh>
      )}

      {bounds.left > 0 && (
        <mesh position={[bounds.left / 2, room.height / 2, room.falseWallDepth]}>
          <planeGeometry args={[bounds.left, room.height]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} />
        </mesh>
      )}

      {room.width - bounds.right > 0 && (
        <mesh position={[bounds.right + (room.width - bounds.right) / 2, room.height / 2, room.falseWallDepth]}>
          <planeGeometry args={[room.width - bounds.right, room.height]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} />
        </mesh>
      )}
    </>
  );
}
