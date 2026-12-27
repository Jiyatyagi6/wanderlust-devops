import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  testId?: string;
  from?: 'bottom' | 'left' | 'right';
}

const start = {
  bottom: { opacity: 0, y: 60, scale: 0.95 },
  left: { opacity: 0, x: -80 },
  right: { opacity: 0, x: 80 },
};

export default function Reveal({ children, className, testId, from = 'bottom' }: RevealProps) {
  return (
    <motion.div
      className={className}
      data-testid={testId}
      initial={start[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 90, damping: 16 }}
    >
      {children}
    </motion.div>
  );
}
