import { useCallback, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import PaperPlane, { Pose } from '@/components/paper-plane';

// The resting position of the logo: nose up and to the right
export const LOGO_POSE: Pose = [28, 24, -8];

const sway = (seconds: number): Pose => [
  LOGO_POSE[0] + 16 * Math.sin(seconds * 0.9),
  LOGO_POSE[1] + 5 * Math.sin(seconds * 1.4),
  LOGO_POSE[2] + 14 * Math.sin(seconds * 1.1),
];

// The plane sways gently, and rolls once around when "roll" grows by 360
export function LogoPlane({
  className = 'h-12 w-12',
  roll,
}: {
  className?: string;
  roll?: { get: () => number };
}) {
  const pose = useCallback(
    (seconds: number): Pose => {
      const [yaw, pitch, bank] = sway(seconds);
      return [yaw, pitch, bank + (roll?.get() ?? 0)];
    },
    [roll]
  );
  return <PaperPlane pose={pose} className={className} />;
}

export default function Logo() {
  const turns = useRef(0);
  const roll = useSpring(0, { stiffness: 60, damping: 13 });
  const rotateX = useSpring(0, { stiffness: 200, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 18 });

  return (
    <motion.div
      className="flex cursor-pointer items-center gap-1.5 md:gap-2"
      style={{ rotateX, rotateY, transformPerspective: 500 }}
      onHoverStart={() => {
        turns.current += 1;
        roll.set(turns.current * 360);
      }}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 40);
        rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -40);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <LogoPlane className="h-10 w-10 shrink-0 md:h-14 md:w-14" roll={roll} />
      {/* One word, coloured white and then coral */}
      <span className="text-depth bg-gradient-to-r from-night-50 from-[64%] to-coral-400 to-[64%] bg-clip-text font-display text-xl tracking-wide text-transparent md:text-3xl">
        WanderLust
      </span>
    </motion.div>
  );
}
