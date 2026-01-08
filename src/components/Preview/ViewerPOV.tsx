import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Vignette } from '../Scene/Vignette';
import { Starfield } from '../Scene/Starfield';
import { Planets } from '../Scene/Planets';
import { WindowFrame } from '../Scene/WindowFrame';
import { FalseWallPanels } from './FalseWallPanels';
import { RoomWalls } from './RoomWalls';
import { useWindowBounds } from '../../hooks/useWindowBounds';
import { useParallax } from '../../hooks/useParallax';
import { COLORS } from '../../config/constants';
import type { SimulatorState } from '../../types';

interface ViewerPOVProps {
  state: SimulatorState;
}

function POVScene({ state }: ViewerPOVProps) {
  const { room, projectedImage, window: windowConfig, viewer, visualization } = state;
  const { fixedCamera } = visualization;

  const centerX = room.width / 2;
  const centerY = room.height / 2;
  const imgCenterY = centerY + projectedImage.positionY;
  const halfWidth = projectedImage.width / 2;
  const halfHeight = projectedImage.height / 2;

  const bounds = useWindowBounds(windowConfig);
  const parallax = useParallax(
    viewer.position,
    windowConfig.position,
    room.falseWallDepth,
    room.depth,
    fixedCamera
  );

  const fixedCamPos = {
    x: windowConfig.position.x,
    y: windowConfig.position.y,
    z: 2,
  };

  useFrame(({ camera }) => {
    if (fixedCamera) {
      camera.position.set(fixedCamPos.x, fixedCamPos.y, fixedCamPos.z);
      camera.lookAt(new THREE.Vector3(fixedCamPos.x, fixedCamPos.y, room.depth));
    } else {
      camera.position.set(viewer.position.x, viewer.position.y, viewer.position.z);
      camera.lookAt(new THREE.Vector3(windowConfig.position.x, windowConfig.position.y, room.depth));
    }
  });

  return (
    <>
      <group position={[parallax.offsetX, parallax.offsetY, 0]}>
        <mesh position={[centerX, centerY, room.depth - 0.1]}>
          <planeGeometry args={[room.width * 2, room.height * 2]} />
          <meshBasicMaterial color={COLORS.SPACE_BACKGROUND} side={THREE.DoubleSide} />
        </mesh>

        <mesh position={[centerX, imgCenterY, room.depth - 0.2]}>
          <planeGeometry args={[projectedImage.width, projectedImage.height]} />
          <meshBasicMaterial color={projectedImage.backgroundColor} side={THREE.DoubleSide} />
        </mesh>

        <Vignette
          width={projectedImage.width}
          height={projectedImage.height}
          centerX={centerX}
          centerY={imgCenterY}
          zPosition={room.depth - 0.35}
          opacity={projectedImage.vignetteOpacity}
          inset={projectedImage.vignetteInset}
          color={projectedImage.vignetteColor}
        />

        <Starfield
          centerX={centerX}
          centerY={imgCenterY}
          halfWidth={halfWidth}
          halfHeight={halfHeight}
          largeStarsZ={room.depth - 0.25}
          tinyStarsZ={room.depth - 0.24}
        />

        <Planets centerX={centerX} centerY={imgCenterY} zPosition={room.depth - 0.3} />
      </group>

      <FalseWallPanels room={room} bounds={bounds} />
      <WindowFrame windowConfig={windowConfig} zPosition={room.falseWallDepth} />
      <RoomWalls room={room} viewer={viewer} />
    </>
  );
}

export function ViewerPOV({ state }: ViewerPOVProps) {
  const { viewer, room, window: windowConfig } = state;

  return (
    <Canvas
      camera={{
        fov: 70,
        near: 0.1,
        far: 100,
        position: [viewer.position.x, viewer.position.y, viewer.position.z],
      }}
      onCreated={({ camera }) => {
        camera.lookAt(new THREE.Vector3(windowConfig.position.x, windowConfig.position.y, room.depth));
      }}
      style={{ background: '#0f0f1a' }}
    >
      <POVScene state={state} />
    </Canvas>
  );
}
