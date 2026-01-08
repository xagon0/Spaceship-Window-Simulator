import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { Room } from './Room';
import { FalseWall } from './FalseWall';
import { Viewer } from './Viewer';
import { ViewFrustum } from './ViewFrustum';
import { Vignette } from './Vignette';
import { Starfield } from './Starfield';
import { Planets } from './Planets';
import { COLORS } from '../../config/constants';
import type { SimulatorState } from '../../types';

interface SceneProps {
  state: SimulatorState;
}

function SceneContent({ state }: SceneProps) {
  const centerX = state.room.width / 2;
  const centerY = state.room.height / 2;
  const imgCenterY = centerY + state.projectedImage.positionY;
  const halfWidth = state.projectedImage.width / 2;
  const halfHeight = state.projectedImage.height / 2;

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 15, 10]} intensity={0.8} castShadow />
      <pointLight position={[5, 5, 5]} intensity={0.3} />

      <mesh position={[centerX, centerY, state.room.depth - 0.1]}>
        <planeGeometry args={[state.room.width, state.room.height]} />
        <meshBasicMaterial color={COLORS.SPACE_BACKGROUND} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[centerX, imgCenterY, state.room.depth - 0.12]}>
        <planeGeometry args={[state.projectedImage.width, state.projectedImage.height]} />
        <meshBasicMaterial color={state.projectedImage.backgroundColor} side={THREE.DoubleSide} />
      </mesh>

      <Vignette
        width={state.projectedImage.width}
        height={state.projectedImage.height}
        centerX={centerX}
        centerY={imgCenterY}
        zPosition={state.room.depth - 0.16}
        opacity={state.projectedImage.vignetteOpacity}
        inset={state.projectedImage.vignetteInset}
        color={state.projectedImage.vignetteColor}
      />

      <Planets centerX={centerX} centerY={imgCenterY} zPosition={state.room.depth - 0.13} />

      <Starfield
        centerX={centerX}
        centerY={imgCenterY}
        halfWidth={halfWidth}
        halfHeight={halfHeight}
        largeStarsZ={state.room.depth - 0.14}
        tinyStarsZ={state.room.depth - 0.13}
      />

      <Room config={state.room} />
      <FalseWall roomConfig={state.room} windowConfig={state.window} />
      <Viewer position={state.viewer.position} showLabel={state.visualization.showLabels} />

      <ViewFrustum
        viewerPosition={state.viewer.position}
        windowConfig={state.window}
        roomConfig={state.room}
        showFrustum={state.visualization.showFrustum}
        frustumOpacity={state.visualization.frustumOpacity}
      />

      <Grid
        position={[5, 0.01, 5]}
        args={[10, 10]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#444"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#666"
        fadeDistance={30}
        fadeStrength={1}
        followCamera={false}
      />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={40}
        target={[5, 4.5, 5]}
      />
    </>
  );
}

export function Scene({ state }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [15, 12, 15], fov: 50 }}
      shadows
      style={{ background: '#1a1a1a' }}
    >
      <SceneContent state={state} />
    </Canvas>
  );
}
