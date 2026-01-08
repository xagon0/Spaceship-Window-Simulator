export const ROOM_DEPTH = 10;

export const VIGNETTE = {
  LAYERS: 10,
  BORDER_RATIO: 0.08,
} as const;

export const STARFIELD = {
  LARGE_COUNT: 50,
  TINY_COUNT: 500,
  SEEDS: {
    LARGE_X: 7.3,
    LARGE_Y: 11.7,
    LARGE_SIZE: 3.1,
    TINY_X1: 2.399,
    TINY_X2: 0.7,
    TINY_Y1: 2.399,
    TINY_Y2: 1.3,
    TINY_SIZE: 5.1,
    TINY_BRIGHTNESS: 7.7,
  },
} as const;

export const PLANETS = {
  ORANGE: { offsetX: 1, offsetY: 0.5, radius: 0.8, color: '#ff4400' },
  BLUE: { offsetX: -1.5, offsetY: -0.3, radius: 0.5, color: '#4488ff' },
} as const;

export const WINDOW_FRAME = {
  THICKNESS: 0.15,
  OFFSET: 0.08,
  Z_OFFSET: 0.02,
  COLOR: '#8b7355',
} as const;

export const COLORS = {
  SPACE_BACKGROUND: '#0a0a18',
  STAR_DEFAULT: '#ffffff',
  STAR_BLUE: '#aaccff',
  FALSE_WALL_RGB: { r: 74, g: 63, b: 53 },
  FLOOR_RGB: { r: 58, g: 58, b: 58 },
  CEILING_RGB: { r: 42, g: 42, b: 42 },
  WALL_RGB: { r: 74, g: 74, b: 74 },
} as const;
