import * as THREE from 'three';
import { VIGNETTE } from '../../config/constants';

interface VignetteProps {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  zPosition: number;
  opacity: number;
  inset: number;
  color: string;
}

export function Vignette({ width, height, centerX, centerY, zPosition, opacity, inset, color }: VignetteProps) {
  if (opacity <= 0) return null;

  return (
    <group position={[centerX, centerY, zPosition]}>
      {[...Array(VIGNETTE.LAYERS)].map((_, i) => {
        const t = i / VIGNETTE.LAYERS;
        const insetAmount = t * inset;
        const frameW = width * (1 - insetAmount);
        const frameH = height * (1 - insetAmount);
        const borderSize = width * VIGNETTE.BORDER_RATIO;
        const layerOpacity = (1 - t) * (1 - t) * opacity * 0.6;

        return (
          <group key={i} position={[0, 0, 0.001 * i]}>
            <mesh position={[0, frameH / 2 - borderSize / 2, 0]}>
              <planeGeometry args={[frameW, borderSize]} />
              <meshBasicMaterial color={color} transparent opacity={layerOpacity} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, -frameH / 2 + borderSize / 2, 0]}>
              <planeGeometry args={[frameW, borderSize]} />
              <meshBasicMaterial color={color} transparent opacity={layerOpacity} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[-frameW / 2 + borderSize / 2, 0, 0]}>
              <planeGeometry args={[borderSize, frameH]} />
              <meshBasicMaterial color={color} transparent opacity={layerOpacity} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[frameW / 2 - borderSize / 2, 0, 0]}>
              <planeGeometry args={[borderSize, frameH]} />
              <meshBasicMaterial color={color} transparent opacity={layerOpacity} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
