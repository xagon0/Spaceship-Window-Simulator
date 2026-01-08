export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface WindowConfig {
  position: Vector3D;
  dimensions: Dimensions;
}

export interface RoomConfig {
  width: number;
  depth: number;
  height: number;
  falseWallDepth: number;
  windowWallOpacity: number;
  roomLightLevel: number;
}

export interface ViewerConfig {
  position: Vector3D;
}

export interface ProjectedImageConfig {
  width: number;
  height: number;
  backgroundColor: string;
  vignetteOpacity: number;
  vignetteInset: number;
  vignetteColor: string;
  positionY: number;
}

export interface SimulatorState {
  room: RoomConfig;
  window: WindowConfig;
  viewer: ViewerConfig;
  projectedImage: ProjectedImageConfig;
  visualization: {
    showFrustum: boolean;
    showLabels: boolean;
    frustumOpacity: number;
    fixedCamera: boolean;
  };
}

export interface FrustumData {
  windowCorners: Vector3D[];
  backWallCorners: Vector3D[];
  visibleArea: {
    width: number;
    height: number;
    centerX: number;
    centerY: number;
  };
  scaleFactor: number;
}
