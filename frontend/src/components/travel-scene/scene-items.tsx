import type { ReactNode } from 'react';
import { MotionValue, motion, useTransform } from 'framer-motion';
import {
  Camera,
  Cloud,
  Compass,
  Pin,
  Suitcase,
  Ticket,
} from '@/components/travel-scene/travel-items';

type Kind = 'compass' | 'ticket' | 'suitcase' | 'camera' | 'pin' | 'cloud' | 'photo';

interface Spot {
  kind: Kind;
  x: number; // from the centre of the globe, in % of the screen width
  y: number; // from the centre of the globe, in px
  size: number; // px
  depth: number; // 0: far away, 1: next to the globe, 2 or more: close to the camera, so out of focus
  tilt: number; // degrees
}

// Where things float on a computer. Every destination takes the next layout.
// The text sits left and right of the globe, so these places keep clear of it.
const wide: Spot[][] = [
  [
    { kind: 'ticket', x: -21, y: -122, size: 150, depth: 1.2, tilt: -16 },
    { kind: 'compass', x: 19, y: -138, size: 92, depth: 1.3, tilt: 14 },
    { kind: 'photo', x: -19, y: 235, size: 128, depth: 1.4, tilt: -10 },
    { kind: 'photo', x: 17, y: 232, size: 118, depth: 1.1, tilt: 12 },
    { kind: 'suitcase', x: 33, y: 385, size: 170, depth: 2.6, tilt: 18 },
    { kind: 'pin', x: -33, y: 345, size: 110, depth: 2.2, tilt: -20 },
    { kind: 'cloud', x: -46, y: 300, size: 330, depth: 2.4, tilt: 0 },
  ],
  [
    { kind: 'camera', x: 18.5, y: -128, size: 104, depth: 1.3, tilt: 14 },
    { kind: 'pin', x: -18, y: -140, size: 66, depth: 1.2, tilt: -14 },
    { kind: 'photo', x: 17, y: 232, size: 130, depth: 1.4, tilt: 9 },
    { kind: 'photo', x: -20, y: 225, size: 116, depth: 1.1, tilt: -13 },
    { kind: 'cloud', x: -38, y: -135, size: 200, depth: 0.4, tilt: 0 },
    { kind: 'compass', x: -34, y: 350, size: 190, depth: 2.6, tilt: -24 },
    { kind: 'ticket', x: 31, y: 395, size: 190, depth: 2.3, tilt: 24 },
  ],
  [
    { kind: 'suitcase', x: -20, y: -135, size: 112, depth: 1.3, tilt: -12 },
    { kind: 'ticket', x: 18.5, y: -140, size: 118, depth: 1.2, tilt: 15 },
    { kind: 'photo', x: -21, y: 230, size: 120, depth: 1.1, tilt: -8 },
    { kind: 'photo', x: 17, y: 235, size: 130, depth: 1.4, tilt: 14 },
    { kind: 'camera', x: 32, y: 395, size: 180, depth: 2.6, tilt: -16 },
    { kind: 'pin', x: -40, y: 335, size: 130, depth: 2.4, tilt: 22 },
  ],
];

// On a phone there is less room: fewer and smaller things, nearer to the edges
const narrow: Spot[][] = [
  [
    { kind: 'ticket', x: -33, y: -108, size: 86, depth: 1.2, tilt: -16 },
    { kind: 'compass', x: 36, y: -108, size: 58, depth: 1.3, tilt: 14 },
    { kind: 'photo', x: -36, y: 150, size: 70, depth: 1.4, tilt: -10 },
    { kind: 'photo', x: 36, y: 158, size: 66, depth: 1.1, tilt: 12 },
  ],
  [
    { kind: 'camera', x: 35, y: -104, size: 72, depth: 1.3, tilt: 14 },
    { kind: 'pin', x: -36, y: -112, size: 38, depth: 1.2, tilt: -14 },
    { kind: 'photo', x: 36, y: 152, size: 72, depth: 1.4, tilt: 9 },
    { kind: 'photo', x: -36, y: 158, size: 64, depth: 1.1, tilt: -13 },
  ],
  [
    { kind: 'suitcase', x: -35, y: -112, size: 64, depth: 1.3, tilt: -12 },
    { kind: 'ticket', x: 34, y: -106, size: 84, depth: 1.2, tilt: 15 },
    { kind: 'photo', x: -36, y: 156, size: 66, depth: 1.1, tilt: -8 },
    { kind: 'photo', x: 36, y: 152, size: 72, depth: 1.4, tilt: 14 },
  ],
];

const drawings = { compass: Compass, ticket: Ticket, suitcase: Suitcase, camera: Camera, pin: Pin };

export interface PhotoCard {
  name: string;
  image: string;
  onSelect: () => void;
}

interface FloatingProps {
  spot: Spot;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  still: boolean;
  children: ReactNode;
}

// One thing: it flies out of the globe, floats, follows the mouse a little,
// and then flies past the camera when the destination changes
function Floating({ spot, index, pointerX, pointerY, still, children }: FloatingProps) {
  const { x, y, size, depth, tilt } = spot;
  const followX = useTransform(pointerX, (value) => value * depth * -22);
  const followY = useTransform(pointerY, (value) => value * depth * -14);
  const near = depth >= 2;

  return (
    <motion.div
      className="absolute left-1/2 top-[var(--globe-y)]"
      style={{
        width: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        zIndex: near ? 6 : depth < 1 ? 0 : 4,
      }}
      initial={still ? false : { x: '0vw', y: 0, scale: 0.1, rotate: tilt - 140, opacity: 0 }}
      animate={{ x: `${x}vw`, y, scale: 1, rotate: tilt, opacity: near ? 0.85 : 1 }}
      exit={
        still
          ? { opacity: 0 }
          : {
              x: `${x * 1.9}vw`,
              y: y * 1.7,
              scale: 1.9,
              opacity: 0,
              transition: { duration: 0.65, ease: 'easeIn' },
            }
      }
      transition={{ type: 'spring', stiffness: 46, damping: 11, delay: 0.1 + index * 0.05 }}
    >
      <motion.div style={{ x: followX, y: followY }}>
        <div
          className="travel-float"
          style={{ animationDuration: `${5 + (index % 4)}s`, animationDelay: `${index * -1.3}s` }}
        >
          <div className={near && spot.kind !== 'cloud' ? 'blur-[5px]' : ''}>{children}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface SceneItemsProps {
  scene: number;
  small: boolean;
  still: boolean;
  photos: PhotoCard[];
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

export default function SceneItems({
  scene,
  small,
  still,
  photos,
  pointerX,
  pointerY,
}: SceneItemsProps) {
  const layouts = small ? narrow : wide;
  let photoNumber = 0;

  return (
    <>
      {layouts[scene % layouts.length].map((spot, index) => {
        let content: ReactNode;
        if (spot.kind === 'photo') {
          const photo = photos[photoNumber];
          photoNumber += 1;
          content = (
            <button
              type="button"
              aria-label={`Show ${photo.name}`}
              onClick={photo.onSelect}
              className="pointer-events-auto block w-full rounded-lg bg-gradient-to-br from-white to-night-200 p-[6%] pb-[4%] text-center shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-110"
            >
              <img
                src={photo.image}
                alt=""
                draggable={false}
                className="aspect-square w-full rounded object-cover"
              />
              <span className="mt-1 block truncate font-display text-[11px] text-night-900 md:text-sm">
                {photo.name}
              </span>
            </button>
          );
        } else if (spot.kind === 'cloud') {
          content = <Cloud className="w-full" />;
        } else {
          const Drawing = drawings[spot.kind];
          content = <Drawing className="w-full" />;
        }
        return (
          <Floating key={index} {...{ spot, index, pointerX, pointerY, still }}>
            {content}
          </Floating>
        );
      })}
    </>
  );
}
