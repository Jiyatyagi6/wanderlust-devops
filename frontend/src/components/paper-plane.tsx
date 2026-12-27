import { SVGProps, useRef } from 'react';
import { useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';

// A paper plane as a real 3D model, without a 3D library.
// For every frame: turn the corners in space, light each folded face, and draw the far faces first.

type Point = [number, number, number]; // x: forward, y: up, z: towards the viewer
export type Pose = [yaw: number, pitch: number, roll: number]; // in degrees

const nose: Point = [1.15, 0, 0];
const keel: Point = [-0.85, -0.5, 0];
const nearFold: Point = [-0.9, 0.04, 0.09];
const farFold: Point = [-0.9, 0.04, -0.09];
const nearCrease: Point = [-0.95, 0.16, 0.5];
const farCrease: Point = [-0.95, 0.16, -0.5];
const nearTip: Point = [-0.8, 0.2, 0.95];
const farTip: Point = [-0.8, 0.2, -0.95];

const faces: { corners: Point[]; colour: string }[] = [
  { corners: [nose, farFold, farCrease], colour: 'fill-night-50 stroke-night-50' },
  { corners: [nose, farCrease, farTip], colour: 'fill-night-200 stroke-night-200' },
  { corners: [nose, keel, farFold], colour: 'fill-coral-700 stroke-coral-700' },
  { corners: [nose, keel, nearFold], colour: 'fill-coral-700 stroke-coral-700' },
  { corners: [nose, nearFold, nearCrease], colour: 'fill-coral-500 stroke-coral-500' },
  { corners: [nose, nearCrease, nearTip], colour: 'fill-coral-400 stroke-coral-400' },
];

const light: Point = [-0.32, 0.81, 0.49]; // from above, a little to the left and in front
const CAMERA = 4.2;
const VIEW_TILT = 24; // we look at the plane slightly from above

const radians = (degrees: number) => (degrees * Math.PI) / 180;

function turn([x, y, z]: Point, [yaw, pitch, roll]: Pose): Point {
  const r = radians(roll);
  [y, z] = [y * Math.cos(r) - z * Math.sin(r), y * Math.sin(r) + z * Math.cos(r)];
  const p = radians(pitch);
  [x, y] = [x * Math.cos(p) - y * Math.sin(p), x * Math.sin(p) + y * Math.cos(p)];
  const w = radians(yaw);
  [x, z] = [x * Math.cos(w) + z * Math.sin(w), -x * Math.sin(w) + z * Math.cos(w)];
  const v = radians(VIEW_TILT);
  [y, z] = [y * Math.cos(v) - z * Math.sin(v), y * Math.sin(v) + z * Math.cos(v)];
  return [x, y, z];
}

function brightness([a, b, c]: Point[]) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(normal[0], normal[1], normal[2]) || 1;
  const side = normal[2] < 0 ? -1 : 1; // paper has two sides: light the one we see
  const amount = (normal[0] * light[0] + normal[1] * light[1] + normal[2] * light[2]) / length;
  return Math.max(0, amount * side);
}

function draw(pose: Pose) {
  return faces
    .map(({ corners, colour }) => {
      const turned = corners.map((corner) => turn(corner, pose));
      const points = turned
        .map(([x, y, z]) => {
          const near = CAMERA / (CAMERA - z);
          return `${(50 + x * near * 38).toFixed(2)},${(50 - y * near * 38).toFixed(2)}`;
        })
        .join(' ');
      const depth = turned.reduce((sum, corner) => sum + corner[2], 0) / 3;
      return { points, colour, depth, shadow: 0.62 * (1 - brightness(turned)) ** 1.3 };
    })
    .sort((a, b) => a.depth - b.depth);
}

interface PaperPlaneProps extends SVGProps<SVGSVGElement> {
  pose: (seconds: number) => Pose;
}

export default function PaperPlane({ pose, ...svgProps }: PaperPlaneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const start = useRef<number | null>(null);
  const inView = useInView(svg);
  const reducedMotion = useReducedMotion();

  useAnimationFrame((time) => {
    if (reducedMotion || !inView || !svg.current) return;
    start.current ??= time;
    const slots = svg.current.children;
    draw(pose((time - start.current) / 1000)).forEach((face, index) => {
      const [paper, shadow] = Array.from(slots[index].children);
      paper.setAttribute('points', face.points);
      paper.setAttribute('class', face.colour);
      shadow.setAttribute('points', face.points);
      shadow.setAttribute('opacity', face.shadow.toFixed(3));
    });
  });

  return (
    <svg ref={svg} viewBox="0 0 100 100" overflow="visible" aria-hidden="true" {...svgProps}>
      {draw(pose(0)).map((face, index) => (
        <g key={index} strokeWidth="0.5" strokeLinejoin="round">
          <polygon points={face.points} className={face.colour} />
          <polygon points={face.points} className="fill-night-950" opacity={face.shadow} />
        </g>
      ))}
    </svg>
  );
}
