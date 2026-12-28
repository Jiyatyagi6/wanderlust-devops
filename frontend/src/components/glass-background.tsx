import { motion } from 'framer-motion';

const blobs = [
  {
    className: '-left-56 -top-14 h-[36rem] w-[36rem] text-coral-400/40 dark:text-coral-600/30',
    animate: { x: [0, 160, 0], y: [0, 120, 0] },
    duration: 22,
  },
  {
    className: '-right-56 top-1/4 h-[40rem] w-[40rem] text-night-400/50 dark:text-night-500/25',
    animate: { x: [0, -180, 0], y: [0, -100, 0] },
    duration: 26,
  },
  {
    className: '-bottom-24 left-1/4 h-[32rem] w-[32rem] text-coral-400/30 dark:text-coral-500/20',
    animate: { x: [0, 120, -80, 0], y: [0, -140, 0, 0] },
    duration: 30,
  },
];

export default function GlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-gradient-to-br from-night-200 via-night-100 to-coral-100 dark:from-night-950 dark:via-night-900 dark:to-night-800"
    >
      {blobs.map((blob) => (
        <motion.div
          key={blob.duration}
          className={`soft-light absolute ${blob.className}`}
          animate={blob.animate}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
