import { useRef } from 'react';
import {
  MotionValue,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import PaperPlane, { Pose } from '@/components/paper-plane';
import { chapters } from '@/constants/chapters';

type Chapter = (typeof chapters)[number];

const count = chapters.length;
const FADE = 0.06; // part of the scroll used to fade a chapter in or out

// The route is a wave. t runs from 0 (first stop) to 1 (last stop).
const legs = count - 1;
const routeX = (t: number) => 60 + 880 * t;
const routeY = (t: number) => 80 + 40 * Math.cos(legs * Math.PI * t);
const routeAngle = (t: number) =>
  (Math.atan2(-40 * legs * Math.PI * Math.sin(legs * Math.PI * t), 880) * 180) / Math.PI;
const routePath = Array.from({ length: 91 }, (_, index) => index / 90)
  .map((t, index) => `${index ? 'L' : 'M'}${routeX(t).toFixed(1)} ${routeY(t).toFixed(1)}`)
  .join(' ');

// The plane waits at each stop, and flies while the chapters change
const flightScroll = [0];
const flightRoute = [0];
for (let leg = 1; leg < count; leg++) {
  flightScroll.push(leg / count - 0.1, leg / count + 0.05);
  flightRoute.push((leg - 1) / legs, leg / legs);
}

const routePose = (seconds: number): Pose => [0, 0, 14 * Math.sin(seconds * 1.6)];

function Route({ progress }: { progress: MotionValue<number> }) {
  const t = useTransform(progress, flightScroll, flightRoute);
  const x = useTransform(t, routeX);
  const y = useTransform(t, routeY);
  const rotate = useTransform(t, routeAngle);

  return (
    <svg viewBox="0 0 1000 160" className="w-full overflow-visible" aria-hidden="true">
      <defs>
        <clipPath id="route-done">
          <motion.rect x="0" y="0" height="160" width={x} />
        </clipPath>
      </defs>
      <path
        d={routePath}
        fill="none"
        className="stroke-night-600"
        strokeWidth="3"
        strokeDasharray="4 12"
        strokeLinecap="round"
      />
      <path
        d={routePath}
        fill="none"
        className="stroke-spark-400"
        strokeWidth="4"
        clipPath="url(#route-done)"
      />
      {chapters.map((chapter, index) => {
        const stop = index / legs;
        const high = index % 2 === 1;
        return (
          <g key={chapter.place}>
            <circle
              cx={routeX(stop)}
              cy={routeY(stop)}
              r="8"
              className="fill-night-950 stroke-coral-400"
              strokeWidth="4"
            />
            <text
              x={routeX(stop)}
              y={routeY(stop) + (high ? -28 : 36)}
              textAnchor="middle"
              className="hidden fill-night-300 text-[16px] md:block"
            >
              {chapter.place}
            </text>
          </g>
        );
      })}
      <motion.g style={{ x, y, rotate }}>
        <g className="origin-center scale-[2] [transform-box:fill-box] md:scale-100">
          <PaperPlane pose={routePose} x="-42" y="-50" width="84" height="84" />
        </g>
      </motion.g>
    </svg>
  );
}

function ChapterPhoto({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / count;
  // Each photo wipes upwards over the one before it, while it zooms out slowly
  const hidden = useTransform(
    progress,
    index === 0 ? [0, 1] : [start - FADE, start + FADE],
    index === 0 ? [0, 0] : [100, 0]
  );
  const clipPath = useMotionTemplate`inset(${hidden}% 0% 0% 0%)`;
  const scale = useTransform(progress, [Math.max(0, start - FADE), start + 1 / count], [1.35, 1]);

  return (
    <motion.div className="absolute inset-0" style={{ clipPath }}>
      <motion.img
        src={chapter.image}
        alt={chapter.place}
        className="h-full w-full object-cover"
        style={{ scale }}
      />
    </motion.div>
  );
}

function ChapterText({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / count;
  const end = (index + 1) / count;
  const isFirst = index === 0;
  const isLast = index === count - 1;
  const range = [start, start + FADE, end - FADE, end];
  const opacity = useTransform(progress, range, [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]);
  const y = useTransform(progress, range, [isFirst ? 0 : 70, 0, 0, isLast ? 0 : -70]);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-start md:justify-center"
      style={{ opacity, y }}
    >
      <ChapterCopy chapter={chapter} index={index} />
    </motion.div>
  );
}

function ChapterCopy({ chapter, index }: { chapter: Chapter; index: number }) {
  return (
    <>
      <div className="text-sm font-medium uppercase tracking-[0.3em] text-spark-400">
        Chapter {index + 1} · {chapter.place}
      </div>
      <h3 className="mt-2 font-display text-4xl leading-tight md:mt-4 md:text-7xl">
        {chapter.title}
      </h3>
      <p className="mt-3 max-w-md text-base text-night-300 md:mt-6 md:text-lg">{chapter.story}</p>
    </>
  );
}

// Without motion, the same story is a simple list
function StillStory() {
  return (
    <section
      id="journey"
      aria-label="The journey"
      className="grid gap-10 bg-night-950 px-4 py-16 text-night-50 md:grid-cols-2 md:px-16"
    >
      {chapters.map((chapter, index) => (
        <div key={chapter.place}>
          <img
            src={chapter.image}
            alt={chapter.place}
            className="mb-6 h-56 w-full rounded-3xl object-cover"
          />
          <ChapterCopy chapter={chapter} index={index} />
        </div>
      ))}
    </section>
  );
}

function MovingStory() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });

  return (
    // The section is tall, and its content stays on screen while the page scrolls through it
    <section
      ref={section}
      id="journey"
      aria-label="The journey"
      className="relative h-[420vh] bg-night-950 text-night-50"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-4 pb-6 pt-10 md:px-16 md:pb-8 md:pt-14">
        <div
          aria-hidden="true"
          className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-coral-600/25 blur-3xl"
        />
        <div className="relative grid min-h-0 flex-1 grid-rows-[52%_1fr] gap-6 md:grid-cols-2 md:grid-rows-1 md:gap-14">
          <div className="glass-dark rounded-[2rem] p-2 md:order-2 md:p-3">
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-night-800">
              {chapters.map((chapter, index) => (
                <ChapterPhoto
                  key={chapter.place}
                  chapter={chapter}
                  index={index}
                  progress={progress}
                />
              ))}
            </div>
          </div>
          <div className="relative">
            {chapters.map((chapter, index) => (
              <ChapterText
                key={chapter.place}
                chapter={chapter}
                index={index}
                progress={progress}
              />
            ))}
          </div>
        </div>
        <div className="relative mx-auto mt-4 w-full max-w-4xl">
          <Route progress={progress} />
        </div>
        <button
          type="button"
          className="relative mt-2 self-center rounded-full px-4 py-2 text-sm text-night-300 underline underline-offset-4 hover:text-coral-400"
          onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Skip to the posts
        </button>
      </div>
    </section>
  );
}

export default function ScrollStory() {
  return useReducedMotion() ? <StillStory /> : <MovingStory />;
}
