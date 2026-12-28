import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import Dots from '@/components/dots';
import PlaceFacts from '@/components/place-facts';
import PaperPlane, { Pose } from '@/components/paper-plane';
import FlightCanvas from '@/components/travel-scene/flight-canvas';
import { LAP_SECONDS, pathPoint, zoom } from '@/components/travel-scene/flight-path';
import SceneItems from '@/components/travel-scene/scene-items';
import { Cloud, ItemColours } from '@/components/travel-scene/travel-items';
import { destinations } from '@/constants/destinations';

const count = destinations.length;
const AUTO_CHANGE_MS = 9000;
const SWIPE_PX = 50;
const START_ANGLE = 0.9;
const degrees = (radians: number) => (radians * 180) / Math.PI;

function useSmallScreen() {
  const [small, setSmall] = useState(() => window.innerWidth < 1024);
  useEffect(() => {
    const update = () => setSmall(window.innerWidth < 1024);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return small;
}

// The first screen: a glass globe with a destination inside, a paper plane that pulls a ribbon
// around it, and travel things that burst out whenever the destination changes
export default function TravelScene() {
  const [active, setActive] = useState(0);
  const [autoChange, setAutoChange] = useState(true);
  const [paused, setPaused] = useState(false);
  const small = useSmallScreen();
  const still = useReducedMotion() ?? false;
  const stage = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const flight = useRef<FlightCanvas | null>(null);
  const angle = useRef(START_ANGLE);
  const dragged = useRef(false);
  const inView = useInView(stage);
  const pointerX = useSpring(0, { stiffness: 60, damping: 16 });
  const pointerY = useSpring(0, { stiffness: 60, damping: 16 });

  const current = destinations[active];
  const globeY = small ? 236 : 300;
  const radius = small ? 98 : 160;

  useEffect(() => {
    if (!autoChange || paused || still || !inView) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % count), AUTO_CHANGE_MS);
    return () => clearInterval(timer);
  }, [autoChange, paused, still, inView]);

  // Once the visitor chooses a place, the scene stops changing by itself
  const goTo = (index: number) => {
    setAutoChange(false);
    setActive((index + count) % count);
  };

  const drawFrame = useCallback(
    (seconds: number) => {
      const [x, y, z] = pathPoint(angle.current);
      const near = zoom(z);
      if (plane.current) {
        plane.current.style.transform = `translate(${x * near * radius}px, ${
          y * near * radius
        }px) scale(${near})`;
        plane.current.style.zIndex = z > 0 ? '3' : '0';
      }
      flight.current?.draw(seconds, angle.current, globeY, radius, destinations[active].bit);
    },
    [active, globeY, radius]
  );

  // Prepare the two canvases, and fit them to the screen
  useEffect(() => {
    if (!stage.current || !back.current || !front.current) return;
    flight.current ??= new FlightCanvas([back.current, front.current]);
    const fit = () => {
      if (!stage.current) return;
      flight.current?.resize(stage.current.clientWidth, stage.current.clientHeight);
      drawFrame(0);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [drawFrame]);

  useEffect(() => {
    if (!still) flight.current?.burst(destinations[active].bit);
  }, [active, still]);

  useAnimationFrame((_, delta) => {
    if (still || !inView) return;
    const seconds = Math.min(delta, 50) / 1000; // no jump after a pause
    angle.current += (seconds / LAP_SECONDS) * Math.PI * 2;
    drawFrame(seconds);
  });

  // The nose of the plane follows the path, and the plane leans into the turn
  const pose = useCallback((): Pose => {
    const [x1, y1, z1] = pathPoint(angle.current);
    const [x2, y2, z2] = pathPoint(angle.current + 0.05);
    const [dx, dy, dz] = [x2 - x1, y2 - y1, z2 - z1];
    return [
      degrees(Math.atan2(-dz, dx)),
      degrees(Math.atan2(-dy, Math.hypot(dx, dz))),
      -22 * Math.sin(angle.current),
    ];
  }, []);

  const photos = [1, 2].map((step) => {
    const index = (active + step) % count;
    return { ...destinations[index], onSelect: () => !dragged.current && goTo(index) };
  });

  return (
    <motion.div
      ref={stage}
      role="group"
      aria-label="Choose a destination"
      className="absolute inset-0 isolate cursor-grab touch-pan-y select-none overflow-hidden [--globe-y:236px] [--globe:196px] active:cursor-grabbing lg:[--globe-y:300px] lg:[--globe:320px]"
      onHoverStart={() => setPaused(true)}
      onHoverEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goTo(active - 1);
        if (event.key === 'ArrowRight') goTo(active + 1);
      }}
      onPointerMove={(event) => {
        if (still || event.pointerType !== 'mouse') return;
        pointerX.set(event.clientX / window.innerWidth - 0.5);
        pointerY.set(event.clientY / window.innerHeight - 0.5);
      }}
      onPanStart={() => {
        dragged.current = true;
      }}
      onPanEnd={(_, info) => {
        if (info.offset.x < -SWIPE_PX) goTo(active + 1);
        if (info.offset.x > SWIPE_PX) goTo(active - 1);
        // The click that ends a drag must not also choose a photo
        setTimeout(() => {
          dragged.current = false;
        }, 0);
      }}
    >
      <ItemColours />

      {/* Coloured light behind the globe */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current.name}
          aria-hidden="true"
          className={`soft-light absolute left-1/2 top-[var(--globe-y)] -ml-[210px] -mt-[210px] h-[420px] w-[420px] lg:-ml-[480px] lg:-mt-[340px] lg:h-[680px] lg:w-[960px] ${current.glow}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      <canvas
        ref={back}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Round stage under the globe */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[calc(var(--globe-y)+var(--globe)*0.42)] h-[calc(var(--globe)*0.3)] w-[calc(var(--globe)*1.5)] -translate-x-1/2"
      >
        <div className="absolute inset-x-0 bottom-0 top-[18%] rounded-[50%] bg-gradient-to-r from-night-950 via-night-700 to-night-950" />
        <div className="absolute inset-x-0 bottom-[18%] top-0 rounded-[50%] border-t border-coral-300/60 bg-gradient-to-b from-night-600 to-night-800" />
        <div className="absolute inset-x-[16%] bottom-[34%] top-[16%] rounded-[50%] bg-night-950/70 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      </div>

      {/* The glass globe */}
      <motion.div
        key={`globe-${active}`}
        className="absolute left-1/2 top-[var(--globe-y)] z-[1] -ml-[calc(var(--globe)/2)] -mt-[calc(var(--globe)/2)] h-[var(--globe)] w-[var(--globe)]"
        initial={still ? false : { scale: 0.86 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 9 }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-full bg-night-800 [transform:translateZ(0)]">
          <motion.img
            src={current.image}
            alt={current.name}
            draggable={false}
            className="absolute left-0 top-0 h-full w-[170%] max-w-none object-cover"
            initial={{ opacity: 0, x: '-4%' }}
            animate={{ opacity: 1, x: still ? '-20%' : '-38%' }}
            transition={{ opacity: { duration: 0.6 }, x: { duration: 14, ease: 'linear' } }}
          />
        </div>
        {/* Round shape: dark edge, bright rim, and two reflections */}
        <div className="globe-glass absolute inset-0 rounded-full" />
      </motion.div>

      {/* Mist at the foot of the globe */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[calc(var(--globe-y)+var(--globe)*0.36)] z-[2] flex w-[calc(var(--globe)*1.7)] -translate-x-1/2 items-end justify-between"
      >
        <Cloud className="travel-float w-[38%]" />
        <Cloud className="travel-float w-[34%] [animation-delay:-3s]" />
      </div>

      <div
        ref={plane}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[var(--globe-y)] -ml-[calc(var(--globe)*0.2)] -mt-[calc(var(--globe)*0.2)] h-[calc(var(--globe)*0.4)] w-[calc(var(--globe)*0.4)]"
      >
        <PaperPlane pose={pose} className="h-full w-full" />
      </div>

      <canvas
        ref={front}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
      />

      {/* Travel things */}
      <AnimatePresence>
        <motion.div
          key={active}
          className="pointer-events-none absolute inset-0"
          exit={{ opacity: 1 }}
        >
          <SceneItems scene={active} {...{ small, still, photos, pointerX, pointerY }} />
        </motion.div>
      </AnimatePresence>

      {/* The place and its facts: right of the globe, and on a phone below it */}
      <div className="pointer-events-none absolute inset-x-4 top-[448px] z-[7] mx-auto max-w-md text-center lg:inset-x-auto lg:right-16 lg:top-[118px] lg:w-64 lg:text-left">
        <motion.div
          key={current.name}
          aria-live={autoChange ? 'off' : 'polite'}
          initial={still ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <div className="font-display text-3xl drop-shadow-lg lg:text-4xl">{current.name}</div>
          <div className="mb-4 mt-1 text-sm text-night-200">{current.tagline}</div>
          <PlaceFacts place={current} />
        </motion.div>
      </div>

      <div className="absolute inset-x-0 top-[394px] z-[7] mx-auto w-fit lg:top-[554px]">
        <Dots labels={destinations.map((place) => place.name)} active={active} onSelect={goTo} />
      </div>
    </motion.div>
  );
}
