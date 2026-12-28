// The flight around the globe, in 3D. All sizes are in globe radiuses.
// x: right, y: down, z: towards the viewer

export type Point = [x: number, y: number, z: number];

export const LAP_SECONDS = 10;
const WIDTH = 0.13; // half the width of the ribbon

export function pathPoint(angle: number): Point {
  const z = Math.sin(angle) * 1.45;
  return [Math.cos(angle) * 1.62, z * 0.24 - Math.cos(angle) * 0.42, z];
}

// Things that are closer to the viewer look larger
export const zoom = (z: number) => 6 / (6 - z);

// The two edges of the ribbon, and how much light it catches. The ribbon twists as it goes round.
export function ribbonAt(angle: number, tail: number) {
  const [x, y, z] = pathPoint(angle);
  const twist = angle * 2 + 0.6;
  const width = WIDTH * (1 - tail * 0.6);
  const up = Math.cos(twist) * width;
  const out = Math.sin(twist) * width;
  const edge = (side: number): [number, number] => {
    const near = zoom(z + side * out * Math.sin(angle));
    return [(x + side * out * Math.cos(angle)) * near, (y + side * (up + out * 0.35)) * near];
  };
  return { z, edges: [edge(-1), edge(1)], light: Math.abs(Math.cos(twist - 0.7)) };
}
