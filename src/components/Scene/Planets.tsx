import * as THREE from 'three';
import { PLANETS } from '../../config/constants';

interface PlanetsProps {
  centerX: number;
  centerY: number;
  zPosition: number;
}

export function Planets({ centerX, centerY, zPosition }: PlanetsProps) {
  return (
    <>
      <mesh position={[centerX + PLANETS.ORANGE.offsetX, centerY + PLANETS.ORANGE.offsetY, zPosition]}>
        <circleGeometry args={[PLANETS.ORANGE.radius, 32]} />
        <meshBasicMaterial color={PLANETS.ORANGE.color} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[centerX + PLANETS.BLUE.offsetX, centerY + PLANETS.BLUE.offsetY, zPosition]}>
        <circleGeometry args={[PLANETS.BLUE.radius, 32]} />
        <meshBasicMaterial color={PLANETS.BLUE.color} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
