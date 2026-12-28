import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  testId?: string;
  from?: 'bottom' | 'left' | 'right';
}

const start = {
  bottom: { opacity: 0, y: 24 },
  left: { opacity: 0, x: -24 },
  right: { opacity: 0, x: 24 },
};

export default function Reveal({ children, className, testId, from = 'bottom' }: RevealProps) {
  return (
    <motion.div
      className={className}
      data-testid={testId}
      initial={start[from]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
