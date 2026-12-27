import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import PostCard from '@/components/post-card';
import Post from '@/types/post-type';

const AUTO_SLIDE_MS = 4000;
const SWIPE_PX = 50;

// Where a card sits, by its distance from the centre: 0 is the centre, 1 is next to it, and so on
function cardPosition(distance: number) {
  const side = Math.sign(distance);
  const steps = Math.min(Math.abs(distance), 3);
  return {
    x: `${side * [0, 70, 116, 135][steps]}%`,
    scale: [1, 0.82, 0.66, 0.5][steps],
    rotateY: -side * [0, 44, 54, 60][steps],
    opacity: steps > 2 ? 0 : 1,
    filter: `brightness(${[1, 0.72, 0.5, 0.4][steps]})`,
  };
}

export default function PostCarousel({ posts }: { posts: Post[] }) {
  const count = posts.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const dragged = useRef(false);
  const dragX = useMotionValue(0);
  const followX = useTransform(dragX, (value) => value / 3);

  const autoSlide = playing && !paused && inView && !reducedMotion && count > 1;

  // A change of card restarts the timer, so a card always stays for the full time
  useEffect(() => {
    if (!autoSlide) return;
    const timer = setTimeout(() => setActive((active + 1) % count), AUTO_SLIDE_MS);
    return () => clearTimeout(timer);
  }, [autoSlide, active, count]);

  const goTo = (index: number) => setActive((index + count) % count);

  // The shorter way round, so that the last card is next to the first one
  const distanceFromCentre = (index: number) => {
    const distance = index - active;
    if (count < 5) return distance;
    const half = Math.floor(count / 2);
    return ((distance + half + count) % count) - half;
  };

  const arrow =
    'glass grid h-12 w-12 place-items-center rounded-full text-xl text-night-900 transition-colors hover:bg-coral-500 dark:text-night-50 dark:hover:bg-coral-500 dark:hover:text-night-950';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Posts carousel"
      className="-mx-4 pb-12 md:-mx-8 lg:-mx-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goTo(active - 1);
        if (event.key === 'ArrowRight') goTo(active + 1);
      }}
    >
      <motion.div
        ref={stage}
        className="relative h-[480px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing md:h-[530px]"
        style={{ perspective: 1200 }}
        onPanStart={() => {
          dragged.current = true;
        }}
        onPan={(_, info) => dragX.set(info.offset.x)}
        onPanEnd={(_, info) => {
          if (info.offset.x < -SWIPE_PX) goTo(active + 1);
          if (info.offset.x > SWIPE_PX) goTo(active - 1);
          animate(dragX, 0, { type: 'spring', stiffness: 120, damping: 20 });
          setTimeout(() => {
            dragged.current = false;
          }, 0);
        }}
        // The click that ends a drag must not also open a post
        onClickCapture={(event) => {
          if (dragged.current) event.stopPropagation();
        }}
      >
        <motion.div className="absolute inset-0" style={{ x: followX }}>
          {posts.map((post, index) => {
            const distance = distanceFromCentre(index);
            const visible = Math.abs(distance) <= 2;
            return (
              <motion.div
                key={post._id}
                aria-hidden={distance !== 0}
                className={`absolute left-1/2 top-6 -ml-[140px] w-[280px] md:-ml-[190px] md:w-[380px] ${
                  visible ? '' : 'pointer-events-none'
                }`}
                style={{ zIndex: 10 - Math.abs(distance), transformPerspective: 1200 }}
                initial={false}
                animate={cardPosition(distance)}
                transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              >
                <PostCard post={post} active={distance === 0} onSelect={() => goTo(index)} />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous post"
          className={arrow}
          onClick={() => goTo(active - 1)}
        >
          ←
        </button>
        <div aria-live={autoSlide ? 'off' : 'polite'} className="w-16 text-center tabular-nums">
          <span className="font-display text-2xl text-coral-700 dark:text-coral-400">
            {active + 1}
          </span>
          <span className="text-night-600 dark:text-night-300"> / {count}</span>
        </div>
        <button
          type="button"
          aria-label="Next post"
          className={arrow}
          onClick={() => goTo(active + 1)}
        >
          →
        </button>
        {!reducedMotion && (
          <button
            type="button"
            aria-label={playing ? 'Stop automatic sliding' : 'Start automatic sliding'}
            className={arrow}
            onClick={() => setPlaying(!playing)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d={playing ? 'M7 5h4v14H7z M13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
