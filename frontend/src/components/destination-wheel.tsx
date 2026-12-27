import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import OrbitPlane from '@/components/orbit-plane';
import { destinations } from '@/constants/destinations';

const count = destinations.length;
const STEP = 16; // degrees between two tiles
const AUTO_TURN_MS = 4500;
const SWIPE_PX = 50;

// The turning point sits far below the tiles, so turning them moves them along an arc
const pivot = 'origin-[50%_620px] md:origin-[50%_1050px]';

// How many places a tile is from the centre: ... -2, -1, 0, 1, 2 ...
function distanceFromCentre(index: number, active: number) {
  const half = Math.floor(count / 2);
  return ((index - active + half + count) % count) - half;
}

export default function DestinationWheel() {
  const [active, setActive] = useState(0);
  const [autoTurn, setAutoTurn] = useState(true);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const dragged = useRef(false);
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-300, 300], [-STEP, STEP]);
  const current = destinations[active];

  useEffect(() => {
    if (!autoTurn || paused || reducedMotion) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % count), AUTO_TURN_MS);
    return () => clearInterval(timer);
  }, [autoTurn, paused, reducedMotion]);

  // Once the visitor chooses a place, the wheel stops turning by itself
  const goTo = (index: number) => {
    setAutoTurn(false);
    setActive((index + count) % count);
  };

  return (
    <motion.div
      role="group"
      aria-label="Choose a destination"
      className="absolute inset-0 isolate cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onHoverStart={() => setPaused(true)}
      onHoverEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPanStart={() => {
        dragged.current = true;
      }}
      onPan={(_, info) => dragX.set(info.offset.x)}
      onPanEnd={(_, info) => {
        if (info.offset.x < -SWIPE_PX) goTo(active + 1);
        if (info.offset.x > SWIPE_PX) goTo(active - 1);
        animate(dragX, 0, { type: 'spring', stiffness: 90, damping: 18 });
        // The click that ends a drag must not also choose a tile
        setTimeout(() => {
          dragged.current = false;
        }, 0);
      }}
    >
      {/* Coloured light behind the centre card */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current.name}
          aria-hidden="true"
          className={`absolute left-1/2 top-24 -ml-[210px] h-[420px] w-[420px] rounded-full blur-3xl md:-ml-[320px] md:w-[640px] ${current.glow}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      {/* Tiles on the arc */}
      <motion.div
        className={`absolute left-1/2 top-40 -ml-12 h-24 w-24 md:-ml-20 md:h-40 md:w-40 ${pivot}`}
        style={{ rotate: dragRotate }}
      >
        {destinations.map((place, index) => {
          const distance = distanceFromCentre(index, active);
          const visible = distance !== 0 && Math.abs(distance) <= 2;
          return (
            <motion.button
              key={place.name}
              type="button"
              aria-label={`Show ${place.name}`}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              className={`group absolute inset-0 rounded-3xl md:rounded-[2.5rem] ${pivot} ${
                visible ? '' : 'pointer-events-none'
              }`}
              initial={false}
              animate={{ rotate: distance * STEP, opacity: Math.abs(distance) <= 2 ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 70, damping: 16 }}
              onClick={() => !dragged.current && goTo(index)}
            >
              <span className="block h-full w-full overflow-hidden rounded-3xl border-4 border-night-200/90 bg-night-700 shadow-2xl shadow-black/50 transition duration-300 group-hover:-translate-y-2 group-hover:border-spark-400 group-focus-visible:border-spark-400 md:rounded-[2.5rem] md:border-8">
                <img
                  src={place.image}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
                />
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      <OrbitPlane />

      {/* Large glass card in the centre */}
      <motion.div
        className="glass-dark absolute left-1/2 top-28 z-[1] -ml-[92px] h-[270px] w-[184px] rounded-[2rem] p-2 md:-ml-[125px] md:h-[350px] md:w-[250px]"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 14 }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-3xl bg-night-800">
          <AnimatePresence initial={false}>
            <motion.img
              key={current.name}
              src={current.image}
              alt={current.name}
              style={{ objectPosition: current.focus }}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950 via-night-950/80 to-transparent px-3 pb-4 pt-14 text-center">
            <motion.div
              key={current.name}
              aria-live={autoTurn ? 'off' : 'polite'}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="font-display text-2xl md:text-3xl">{current.name}</div>
              <div className="mt-1 text-xs text-night-200 md:text-sm">{current.tagline}</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Previous and next */}
      <div className="absolute left-1/2 top-[394px] z-[3] flex -translate-x-1/2 gap-3 md:top-[474px]">
        {[
          { label: 'Previous destination', arrow: '←', move: -1 },
          { label: 'Next destination', arrow: '→', move: 1 },
        ].map(({ label, arrow, move }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            className="glass-dark h-11 w-11 rounded-full text-lg transition-colors hover:bg-coral-500 hover:text-night-950"
            onClick={() => goTo(active + move)}
          >
            {arrow}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
