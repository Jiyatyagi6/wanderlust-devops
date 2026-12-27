import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const rows = [
  { words: ['Explore', 'Wander', 'Discover', 'Explore', 'Wander', 'Discover'], from: 0, to: -30 },
  { words: ['Read', 'Write', 'Remember', 'Read', 'Write', 'Remember'], from: -30, to: 0 },
];

// Very large words that slide sideways as the page scrolls. Decoration only.
export default function MovingWords() {
  const section = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], [`${rows[0].from}%`, `${rows[0].to}%`]);
  const right = useTransform(scrollYProgress, [0, 1], [`${rows[1].from}%`, `${rows[1].to}%`]);

  return (
    <div
      ref={section}
      aria-hidden="true"
      className="pointer-events-none select-none overflow-hidden py-12 md:py-20"
    >
      {rows.map((row, rowIndex) => (
        <motion.div
          key={rowIndex}
          className="flex w-max gap-8 whitespace-nowrap font-display text-7xl leading-tight md:gap-14 md:text-[10rem]"
          style={{ x: reducedMotion ? 0 : rowIndex === 0 ? left : right }}
        >
          {row.words.map((word, index) => (
            <span
              key={index}
              className={
                (index + rowIndex) % 2 === 0 ? 'text-night-800 dark:text-night-100' : 'text-outline'
              }
            >
              {word}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
