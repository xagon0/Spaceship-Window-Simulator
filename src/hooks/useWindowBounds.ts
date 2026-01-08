import { useMemo } from 'react';
import type { WindowConfig } from '../types';

export interface WindowBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function useWindowBounds(windowConfig: WindowConfig): WindowBounds {
  return useMemo(() => ({
    left: windowConfig.position.x - windowConfig.dimensions.width / 2,
    right: windowConfig.position.x + windowConfig.dimensions.width / 2,
    bottom: windowConfig.position.y - windowConfig.dimensions.height / 2,
    top: windowConfig.position.y + windowConfig.dimensions.height / 2,
  }), [windowConfig.position.x, windowConfig.position.y, windowConfig.dimensions.width, windowConfig.dimensions.height]);
}
