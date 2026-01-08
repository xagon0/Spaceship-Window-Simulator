import { useControls, folder } from 'leva';
import { ROOM_DEPTH } from '../config/constants';
import type { SimulatorState } from '../types';

export function useSimulatorControls(): SimulatorState {
  const viewer = useControls('Viewer Position', {
    x: { value: 5, min: 0, max: 10, step: 0.1, label: 'X (left-right)' },
    y: { value: 5, min: 1, max: 8, step: 0.1, label: 'Y (eye height)' },
    distanceFromWindow: { value: 4, min: 0.5, max: 8.5, step: 0.1, label: 'Distance from Window (ft)' },
  });

  const windowControls = useControls('Window', {
    dimensions: folder({
      width: { value: 4, min: 2, max: 6, step: 0.25, label: 'Width (ft)' },
      height: { value: 4, min: 3, max: 6, step: 0.25, label: 'Height (ft)' },
    }),
    position: folder({
      posX: { value: 5, min: 2, max: 8, step: 0.1, label: 'X Position' },
      posY: { value: 4.5, min: 2, max: 7, step: 0.1, label: 'Y Position' },
    }),
  });

  const room = useControls('Room', {
    ceilingHeight: { value: 9, min: 8, max: 10, step: 0.5, label: 'Ceiling Height (ft)' },
    windowWallDistance: { value: 1, min: 0.5, max: 5, step: 0.25, label: 'Window Wall from Back (ft)' },
    windowWallOpacity: { value: 1, min: 0, max: 1, step: 0.05, label: 'Window Wall Opacity' },
    roomLightLevel: { value: 0.3, min: 0, max: 1, step: 0.05, label: 'Room Light Level' },
  });

  const projectedImage = useControls('Projected Image', {
    imageWidth: { value: 8, min: 4, max: 10, step: 0.5, label: 'Width (ft)' },
    imageHeight: { value: 6, min: 3, max: 8, step: 0.5, label: 'Height (ft)' },
    positionY: { value: 0, min: -3, max: 3, step: 0.1, label: 'Vertical Offset (ft)' },
    backgroundColor: { value: '#1a0a3e', label: 'Background Color' },
    vignetteOpacity: { value: 0.7, min: 0, max: 1, step: 0.05, label: 'Vignette Intensity' },
    vignetteInset: { value: 0.4, min: 0.1, max: 0.8, step: 0.05, label: 'Vignette Reach' },
    vignetteColor: { value: '#000000', label: 'Vignette Color' },
  });

  const visualization = useControls('Visualization', {
    showFrustum: { value: true, label: 'Show Frustum' },
    showLabels: { value: true, label: 'Show Labels' },
    frustumOpacity: { value: 0.15, min: 0, max: 0.5, step: 0.05, label: 'Frustum Opacity' },
    fixedCamera: { value: false, label: 'Fixed POV Camera' },
  });

  const falseWallDepth = ROOM_DEPTH - room.windowWallDistance;

  // Convert distance from window to actual Z position
  const viewerZ = falseWallDepth - viewer.distanceFromWindow;

  return {
    viewer: { position: { x: viewer.x, y: viewer.y, z: viewerZ } },
    window: {
      dimensions: { width: windowControls.width, height: windowControls.height },
      position: { x: windowControls.posX, y: windowControls.posY, z: falseWallDepth },
    },
    room: {
      width: 10,
      depth: ROOM_DEPTH,
      height: room.ceilingHeight,
      falseWallDepth: falseWallDepth,
      windowWallOpacity: room.windowWallOpacity,
      roomLightLevel: room.roomLightLevel,
    },
    projectedImage: {
      width: projectedImage.imageWidth,
      height: projectedImage.imageHeight,
      backgroundColor: projectedImage.backgroundColor,
      vignetteOpacity: projectedImage.vignetteOpacity,
      vignetteInset: projectedImage.vignetteInset,
      vignetteColor: projectedImage.vignetteColor,
      positionY: projectedImage.positionY,
    },
    visualization,
  };
}
