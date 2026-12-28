import { motion } from 'framer-motion';
import TravelScene from '@/components/travel-scene';

const title = 'Journey Beyond Horizons';

function hero() {
  return (
    <>
      {/* Mountains in front of the light, behind the globe */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-3/5 w-full"
        viewBox="0 0 1440 480"
        preserveAspectRatio="xMidYMax slice"
      >
        <path
          className="fill-night-800"
          d="M0 330 L150 220 L270 290 L430 150 L560 230 L720 70 L880 220 L1010 140 L1180 280 L1300 210 L1440 310 V480 H0 Z"
        />
        <path
          className="fill-night-900"
          d="M0 400 L190 310 L340 370 L540 250 L720 180 L900 260 L1090 360 L1260 300 L1440 390 V480 H0 Z"
        />
      </svg>
      <TravelScene />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center bg-gradient-to-t from-night-950 via-night-950/80 to-transparent px-4 pb-6 pt-8 text-center lg:inset-x-auto lg:bottom-auto lg:left-16 lg:top-[170px] lg:w-72 lg:items-start lg:bg-none lg:p-0 lg:text-left">
        <h1 aria-label={title} className="font-display text-4xl drop-shadow-lg lg:text-6xl">
          {title.split(' ').map((word, index) => (
            <motion.span
              key={word}
              aria-hidden="true"
              className="mx-1.5 inline-block lg:mx-0 lg:block"
              initial={{ opacity: 0, y: 60, rotate: 8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.3 + index * 0.2, type: 'spring', stiffness: 120, damping: 12 }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mb-4 mt-2 max-w-xl text-sm text-night-200 lg:mb-6 lg:mt-4 lg:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
        >
          When to go, what to see and what to know. Pick a place and read before you pack.
        </motion.p>
        <motion.button
          type="button"
          className="btn-brand pointer-events-auto rounded-full px-6 py-2.5 font-semibold"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          Explore destinations
        </motion.button>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-16 z-10 hidden items-center gap-3 text-sm text-night-300 lg:flex"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-night-400 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-spark-400"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll to explore
      </div>
    </>
  );
}

export default hero;
