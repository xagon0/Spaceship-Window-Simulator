import { useMemo } from 'react';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useWindowFrustum } from '../../hooks/useWindowFrustum';
import type { Vector3D, WindowConfig, RoomConfig } from '../../types';

interface ViewFrustumProps {
  viewerPosition: Vector3D;
  windowConfig: WindowConfig;
  roomConfig: RoomConfig;
  showFrustum?: boolean;
  frustumOpacity?: number;
}

export function ViewFrustum({
  viewerPosition,
  windowConfig,
  roomConfig,
  showFrustum = true,
  frustumOpacity = 0.15,
}: ViewFrustumProps) {
  const { windowCorners, backWallCorners, visibleArea } = useWindowFrustum(
    viewerPosition,
    windowConfig,
    roomConfig.falseWallDepth,
    roomConfig.depth
  );

  const viewer = useMemo(
    (): [number, number, number] => [viewerPosition.x, viewerPosition.y, viewerPosition.z],
    [viewerPosition.x, viewerPosition.y, viewerPosition.z]
  );

  const windowPoints = useMemo(
    () => windowCorners.map((c): [number, number, number] => [c.x, c.y, c.z]),
    [windowCorners]
  );
  const backWallPoints = useMemo(
    () => backWallCorners.map((c): [number, number, number] => [c.x, c.y, c.z]),
    [backWallCorners]
  );

  // Create frustum mesh geometry
  const frustumGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();

    // 9 vertices: viewer + 4 window corners + 4 back wall corners
    const vertices = new Float32Array([
      // 0: Viewer (apex)
      viewer[0], viewer[1], viewer[2],
      // 1-4: Window corners (TL, TR, BR, BL)
      ...windowCorners.flatMap((c) => [c.x, c.y, c.z]),
      // 5-8: Back wall corners (TL, TR, BR, BL)
      ...backWallCorners.flatMap((c) => [c.x, c.y, c.z]),
    ]);

    // Triangles for the frustum sides
    const indices = new Uint16Array([
      // Viewer to window corners (4 triangles)
      0, 1, 2,
      0, 2, 3,
      0, 3, 4,
      0, 4, 1,
      // Window to back wall (4 quads = 8 triangles)
      1, 5, 6, 1, 6, 2,
      2, 6, 7, 2, 7, 3,
      3, 7, 8, 3, 8, 4,
      4, 8, 5, 4, 5, 1,
    ]);

    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));

    return geometry;
  }, [viewer, windowCorners, backWallCorners]);

  if (!showFrustum) return null;

  return (
    <group>
      {/* Lines from viewer to window corners */}
      {windowPoints.map((point, i) => (
        <Line key={`v-w-${i}`} points={[viewer, point]} color="#ff6b35" lineWidth={1.5} />
      ))}

      {/* Lines from window corners to back wall corners */}
      {windowPoints.map((wPoint, i) => (
        <Line
          key={`w-b-${i}`}
          points={[wPoint, backWallPoints[i]]}
          color="#ff6b35"
          lineWidth={1.5}
          dashed
          dashSize={0.2}
          gapSize={0.1}
        />
      ))}

      {/* Window frame highlight */}
      <Line
        points={[...windowPoints, windowPoints[0]]}
        color="#ffaa00"
        lineWidth={2}
      />

      {/* Visible area on back wall */}
      <Line
        points={[...backWallPoints, backWallPoints[0]]}
        color="#00ff88"
        lineWidth={2}
      />

      {/* Semi-transparent frustum volume */}
      <mesh geometry={frustumGeometry}>
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={frustumOpacity}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Visible area fill on back wall */}
      <mesh position={[visibleArea.centerX, visibleArea.centerY, roomConfig.depth - 0.02]}>
        <planeGeometry args={[visibleArea.width, visibleArea.height]} />
        <meshBasicMaterial color="#00ff88" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}
