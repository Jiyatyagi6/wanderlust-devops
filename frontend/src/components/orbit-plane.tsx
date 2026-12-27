import { useCallback, useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';
import PaperPlane, { Pose } from '@/components/paper-plane';

const TURN_SECONDS = 11;
const START = 0.7; // where on the circle the plane begins, in radians

const angleAt = (seconds: number) => START + (seconds / TURN_SECONDS) * Math.PI * 2;

// The nose follows the circle, and the plane leans so that we see its top side
const pose = (seconds: number): Pose => {
  const angle = angleAt(seconds);
  const yaw = (Math.atan2(-Math.cos(angle), -Math.sin(angle)) * 180) / Math.PI;
  return [yaw, 6 * Math.sin(angle * 2), -20 * Math.sin(angle)];
};

function place(seconds: number) {
  const angle = angleAt(seconds);
  const depth = Math.sin(angle); // 1: in front of the card, -1: behind it
  const size = 0.8 + 0.3 * depth;
  const y = depth * 46 + Math.sin(angle * 2) * 16;
  return {
    transform: `translate(calc(var(--orbit) * ${Math.cos(angle).toFixed(4)}), ${y.toFixed(
      1
    )}px) scale(${size.toFixed(3)})`,
    zIndex: depth > 0 ? 2 : 0,
  };
}

// A paper plane that circles the centre card of the hero: in front of it, and then behind it
export default function OrbitPlane() {
  const holder = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useAnimationFrame((time) => {
    if (reducedMotion || !holder.current) return;
    start.current ??= time;
    const { transform, zIndex } = place((time - start.current) / 1000);
    holder.current.style.transform = transform;
    holder.current.style.zIndex = String(zIndex);
  });

  const steady = useCallback(pose, []);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-48 -ml-10 h-20 w-20 [--orbit:128px] md:top-52 md:-ml-16 md:h-32 md:w-32 md:[--orbit:215px]"
      style={place(0)}
    >
      <PaperPlane pose={steady} className="h-full w-full drop-shadow-2xl" />
    </div>
  );
}
