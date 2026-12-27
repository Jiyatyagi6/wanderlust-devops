import { motion } from 'framer-motion';

const blobs = [
  {
    className: '-left-32 top-10 h-96 w-96 bg-orange-400/40 dark:bg-orange-600/30',
    animate: { x: [0, 160, 0], y: [0, 120, 0] },
    duration: 22,
  },
  {
    className: '-right-32 top-1/3 h-[28rem] w-[28rem] bg-zinc-400/50 dark:bg-zinc-500/25',
    animate: { x: [0, -180, 0], y: [0, -100, 0] },
    duration: 26,
  },
  {
    className: 'bottom-0 left-1/3 h-80 w-80 bg-amber-400/35 dark:bg-orange-500/20',
    animate: { x: [0, 120, -80, 0], y: [0, -140, 0, 0] },
    duration: 30,
  },
];

export default function GlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-gradient-to-br from-zinc-200 via-zinc-100 to-orange-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-800"
    >
      {blobs.map((blob) => (
        <motion.div
          key={blob.duration}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={blob.animate}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
