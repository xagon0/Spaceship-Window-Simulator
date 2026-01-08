import { Leva } from 'leva';
import { Scene } from '../Scene/Scene';
import { ViewerPOV } from '../Preview/ViewerPOV';
import { InfoPanel } from './InfoPanel';
import { useSimulatorControls } from '../../hooks/useSimulatorControls';

export function Layout() {
  const state = useSimulatorControls();

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>3D Parallax Window Simulator</h1>
        <p>Visualize how projected images appear through a window at different viewing angles</p>
      </header>

      <main className="app-main">
        <div className="split-view">
          <div className="view-panel">
            <div className="panel-header">Room Overview</div>
            <div className="canvas-container">
              <Scene state={state} />
            </div>
          </div>

          <div className="view-panel">
            <div className="panel-header">Viewer Perspective</div>
            <div className="canvas-container">
              <ViewerPOV state={state} />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <InfoPanel state={state} />
      </footer>

      <Leva
        collapsed={false}
        flat
        titleBar={{ title: 'Controls' }}
        theme={{
          colors: {
            accent1: '#00aaff',
            accent2: '#00ff88',
          },
        }}
      />
    </div>
  );
}
