interface RGB {
  r: number;
  g: number;
  b: number;
}

export function getLightedColor(rgb: RGB, lightLevel: number): string {
  return `rgb(${Math.floor(rgb.r * lightLevel)}, ${Math.floor(rgb.g * lightLevel)}, ${Math.floor(rgb.b * lightLevel)})`;
}
