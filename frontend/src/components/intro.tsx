import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LOGO_POSE } from '@/components/logo';
import PaperPlane, { Pose } from '@/components/paper-plane';

const SEEN_KEY = 'wanderlust-intro-seen';
const SHOW_MS = 3000;
const FLIGHT_SECONDS = 1.7;

// The plane arrives in a spiral, and then turns slowly in the middle of the screen
const flight = (seconds: number): Pose => {
  const left = (1 - Math.min(seconds / FLIGHT_SECONDS, 1)) ** 3;
  const after = Math.max(0, seconds - FLIGHT_SECONDS);
  return [
    LOGO_POSE[0] + 420 * left + 18 * Math.sin(after * 1.6),
    LOGO_POSE[1] - 30 * left,
    LOGO_POSE[2] - 540 * left + 10 * Math.sin(after * 1.2),
  ];
};

// Opening animation: shown once per browser tab, on the home page only. A click or key skips it.
export default function Intro() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(
    () => window.location.pathname === '/' && !sessionStorage.getItem(SEEN_KEY)
  );

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem(SEEN_KEY, 'yes');
    const hide = () => setVisible(false);
    const timer = setTimeout(hide, SHOW_MS);
    window.addEventListener('keydown', hide);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', hide);
    };
  }, [visible]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[60]"
          exit={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          onClick={() => setVisible(false)}
        >
          {/* The coral sheet follows the dark sheet up, like two curtains */}
          <motion.div
            className="absolute inset-0 bg-coral-500"
            exit={{ y: '-100%' }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-night-950"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              initial={{ x: '-45vw', y: '38vh', scale: 0.15 }}
              animate={{ x: 0, y: 0, scale: 1 }}
              transition={{ duration: FLIGHT_SECONDS, ease: [0.16, 1, 0.3, 1] }}
            >
              <PaperPlane pose={flight} className="h-52 w-52 md:h-72 md:w-72" />
            </motion.div>
            <div className="text-depth flex font-display text-5xl [perspective:700px] md:text-7xl">
              {'WanderLust'.split('').map((letter, index) => (
                <motion.span
                  key={index}
                  className={index < 6 ? 'text-night-50' : 'text-coral-400'}
                  initial={{ opacity: 0, y: 60, rotateX: -100 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: 1.1 + index * 0.05,
                    type: 'spring',
                    stiffness: 140,
                    damping: 13,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
