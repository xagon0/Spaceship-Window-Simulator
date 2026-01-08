import * as THREE from 'three';
import { getLightedColor } from '../../utils/colors';
import { COLORS } from '../../config/constants';
import type { RoomConfig, ViewerConfig } from '../../types';

interface RoomWallsProps {
  room: RoomConfig;
  viewer: ViewerConfig;
}

export function RoomWalls({ room, viewer }: RoomWallsProps) {
  const centerX = room.width / 2;
  const centerZ = (room.falseWallDepth + viewer.position.z) / 2;
  const depth = room.falseWallDepth - viewer.position.z + 1;

  const floorColor = getLightedColor(COLORS.FLOOR_RGB, room.roomLightLevel);
  const ceilingColor = getLightedColor(COLORS.CEILING_RGB, room.roomLightLevel);
  const wallColor = getLightedColor(COLORS.WALL_RGB, room.roomLightLevel);

  return (
    <>
      <mesh position={[centerX, 0, centerZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[room.width, depth]} />
        <meshBasicMaterial color={floorColor} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[centerX, room.height, centerZ]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[room.width, depth]} />
        <meshBasicMaterial color={ceilingColor} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, room.height / 2, centerZ]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, room.height]} />
        <meshBasicMaterial color={wallColor} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[room.width, room.height / 2, centerZ]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, room.height]} />
        <meshBasicMaterial color={wallColor} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
