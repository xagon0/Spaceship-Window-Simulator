import * as THREE from 'three';
import { STARFIELD, COLORS } from '../../config/constants';

interface StarfieldProps {
  centerX: number;
  centerY: number;
  halfWidth: number;
  halfHeight: number;
  largeStarsZ: number;
  tinyStarsZ: number;
}

export function Starfield({ centerX, centerY, halfWidth, halfHeight, largeStarsZ, tinyStarsZ }: StarfieldProps) {
  return (
    <>
      {[...Array(STARFIELD.LARGE_COUNT)].map((_, i) => {
        const x = centerX + Math.sin(i * STARFIELD.SEEDS.LARGE_X) * halfWidth * 0.9;
        const y = centerY + Math.cos(i * STARFIELD.SEEDS.LARGE_Y) * halfHeight * 0.9;
        const size = 0.06 + Math.abs(Math.sin(i * STARFIELD.SEEDS.LARGE_SIZE)) * 0.06;
        const color = i % 5 === 0 ? COLORS.STAR_BLUE : COLORS.STAR_DEFAULT;

        return (
          <mesh key={`star-${i}`} position={[x, y, largeStarsZ]}>
            <circleGeometry args={[size, 8]} />
            <meshBasicMaterial color={color} side={THREE.DoubleSide} />
          </mesh>
        );
      })}

      {[...Array(STARFIELD.TINY_COUNT)].map((_, i) => {
        const x = centerX + Math.sin(i * STARFIELD.SEEDS.TINY_X1) * Math.cos(i * STARFIELD.SEEDS.TINY_X2) * halfWidth * 0.95;
        const y = centerY + Math.cos(i * STARFIELD.SEEDS.TINY_Y1) * Math.sin(i * STARFIELD.SEEDS.TINY_Y2) * halfHeight * 0.95;
        const size = 0.01 + Math.abs(Math.sin(i * STARFIELD.SEEDS.TINY_SIZE)) * 0.015;
        const brightness = 0.3 + Math.abs(Math.sin(i * STARFIELD.SEEDS.TINY_BRIGHTNESS)) * 0.7;
        const gray = Math.floor(255 * brightness);

        return (
          <mesh key={`tiny-${i}`} position={[x, y, tinyStarsZ]}>
            <circleGeometry args={[size, 4]} />
            <meshBasicMaterial color={`rgb(${gray}, ${gray}, ${gray})`} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </>
  );
}
