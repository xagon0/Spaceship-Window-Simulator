import { useMemo } from 'react';
import type { Vector3D } from '../types';

export interface ParallaxResult {
  offsetX: number;
  offsetY: number;
  ratio: number;
}

export function useParallax(
  viewerPosition: Vector3D,
  windowPosition: { x: number; y: number },
  windowDepth: number,
  backWallDepth: number,
  enabled: boolean
): ParallaxResult {
  return useMemo(() => {
    if (!enabled) {
      return { offsetX: 0, offsetY: 0, ratio: 0 };
    }

    const windowDist = windowDepth - viewerPosition.z;
    const backWallDist = backWallDepth - viewerPosition.z;
    const ratio = (backWallDist - windowDist) / windowDist;

    const viewerOffsetX = viewerPosition.x - windowPosition.x;
    const viewerOffsetY = viewerPosition.y - windowPosition.y;

    return {
      offsetX: -viewerOffsetX * ratio,
      offsetY: -viewerOffsetY * ratio,
      ratio,
    };
  }, [viewerPosition, windowPosition.x, windowPosition.y, windowDepth, backWallDepth, enabled]);
}
