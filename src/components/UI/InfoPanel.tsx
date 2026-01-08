import { useWindowFrustum } from '../../hooks/useWindowFrustum';
import type { SimulatorState } from '../../types';

interface InfoPanelProps {
  state: SimulatorState;
}

export function InfoPanel({ state }: InfoPanelProps) {
  const { room, window: windowConfig, projectedImage, viewer } = state;

  const { visibleArea, scaleFactor } = useWindowFrustum(
    viewer.position,
    windowConfig,
    room.falseWallDepth,
    room.depth
  );

  // Calculate coverage percentage
  const projectedArea = projectedImage.width * projectedImage.height;
  const visibleAreaSize = visibleArea.width * visibleArea.height;
  const coverage = Math.min(100, (visibleAreaSize / projectedArea) * 100);

  // Distance to window
  const distanceToWindow = room.falseWallDepth - viewer.position.z;

  return (
    <div className="info-panel">
      <h3>Calculations</h3>
      <div className="info-grid">
        <div className="info-item">
          <span className="label">Window Size:</span>
          <span className="value">
            {windowConfig.dimensions.width.toFixed(1)} x {windowConfig.dimensions.height.toFixed(1)} ft
          </span>
        </div>
        <div className="info-item">
          <span className="label">Visible Area:</span>
          <span className="value">
            {visibleArea.width.toFixed(2)} x {visibleArea.height.toFixed(2)} ft
          </span>
        </div>
        <div className="info-item">
          <span className="label">Scale Factor:</span>
          <span className="value">{scaleFactor.toFixed(2)}x</span>
        </div>
        <div className="info-item">
          <span className="label">Image Coverage:</span>
          <span className="value">{coverage.toFixed(1)}%</span>
        </div>
        <div className="info-item">
          <span className="label">Distance to Window:</span>
          <span className="value">{distanceToWindow.toFixed(1)} ft</span>
        </div>
        <div className="info-item">
          <span className="label">Viewer Position:</span>
          <span className="value">
            ({viewer.position.x.toFixed(1)}, {viewer.position.y.toFixed(1)}, {viewer.position.z.toFixed(1)})
          </span>
        </div>
      </div>
    </div>
  );
}
