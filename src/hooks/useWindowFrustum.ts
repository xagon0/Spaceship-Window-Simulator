import { useMemo } from 'react';
import type { Vector3D, WindowConfig, FrustumData } from '../types';

export function useWindowFrustum(
  viewerPosition: Vector3D,
  windowConfig: WindowConfig,
  falseWallZ: number,
  backWallZ: number
): FrustumData {
  return useMemo(() => {
    const { x: vx, y: vy, z: vz } = viewerPosition;
    const { position: winPos, dimensions: winDim } = windowConfig;

    const halfWidth = winDim.width / 2;
    const halfHeight = winDim.height / 2;

    // Window corners (on false wall at z = falseWallZ)
    const windowCorners: Vector3D[] = [
      { x: winPos.x - halfWidth, y: winPos.y + halfHeight, z: falseWallZ }, // Top-left
      { x: winPos.x + halfWidth, y: winPos.y + halfHeight, z: falseWallZ }, // Top-right
      { x: winPos.x + halfWidth, y: winPos.y - halfHeight, z: falseWallZ }, // Bottom-right
      { x: winPos.x - halfWidth, y: winPos.y - halfHeight, z: falseWallZ }, // Bottom-left
    ];

    // Project each window corner to the back wall using ray casting
    const backWallCorners: Vector3D[] = windowCorners.map((corner) => {
      // Direction from viewer to window corner
      const dx = corner.x - vx;
      const dy = corner.y - vy;
      const dz = corner.z - vz;

      // Parameter t for intersection with back wall (z = backWallZ)
      const t = (backWallZ - vz) / dz;

      return {
        x: vx + t * dx,
        y: vy + t * dy,
        z: backWallZ,
      };
    });

    // Calculate visible area dimensions
    const visibleWidth = Math.abs(backWallCorners[1].x - backWallCorners[0].x);
    const visibleHeight = Math.abs(backWallCorners[0].y - backWallCorners[3].y);
    const centerX = (backWallCorners[0].x + backWallCorners[1].x) / 2;
    const centerY = (backWallCorners[0].y + backWallCorners[3].y) / 2;

    // Scale factor: ratio of distances
    const distToWindow = falseWallZ - vz;
    const distToBackWall = backWallZ - vz;
    const scaleFactor = distToWindow > 0 ? distToBackWall / distToWindow : 1;

    return {
      windowCorners,
      backWallCorners,
      visibleArea: {
        width: visibleWidth,
        height: visibleHeight,
        centerX,
        centerY,
      },
      scaleFactor,
    };
  }, [viewerPosition, windowConfig, falseWallZ, backWallZ]);
}
