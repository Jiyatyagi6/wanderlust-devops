import type { SVGProps } from 'react';

// Small drawings that fly around the globe. The colours come from tailwind.config.js.

type Item = (props: SVGProps<SVGSVGElement>) => JSX.Element;

// Shared colour fades. Put this once on the page, before the drawings.
export function ItemColours() {
  const fade = (id: string, from: string, to: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" className={from} />
      <stop offset="1" className={to} />
    </linearGradient>
  );
  return (
    <svg className="absolute h-0 w-0" aria-hidden="true">
      <defs>
        {fade('item-coral', '[stop-color:#ffa399]', '[stop-color:#b32d20]')}
        {fade('item-paper', '[stop-color:#ffffff]', '[stop-color:#c9b6d3]')}
        {fade('item-night', '[stop-color:#846a94]', '[stop-color:#241630]')}
        {fade('item-lime', '[stop-color:#e5f9b4]', '[stop-color:#a9d63f]')}
        {fade('item-brass', '[stop-color:#ffe2de]', '[stop-color:#ed4a3c]')}
      </defs>
    </svg>
  );
}

export const Compass: Item = (props) => (
  <svg viewBox="0 0 120 120" {...props}>
    <circle cx="64" cy="66" r="52" className="fill-night-950/60" />
    <circle cx="60" cy="60" r="54" fill="url(#item-brass)" />
    <circle cx="60" cy="60" r="45" fill="url(#item-night)" />
    <circle cx="60" cy="60" r="40" fill="url(#item-paper)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <path
        key={angle}
        d={angle % 90 ? 'M60 24v5' : 'M60 23v10'}
        transform={`rotate(${angle} 60 60)`}
        className="stroke-night-800"
        strokeWidth={angle % 90 ? 2 : 4}
        strokeLinecap="round"
      />
    ))}
    <g transform="rotate(38 60 60)">
      <path d="M60 28l8 32H52z" className="fill-coral-500" />
      <path d="M60 28v32h-8z" className="fill-coral-700" />
      <path d="M60 92l8-32H52z" className="fill-night-600" />
      <path d="M60 92V60h-8z" className="fill-night-800" />
    </g>
    <circle cx="60" cy="60" r="5" className="fill-spark-400" />
    <path
      d="M27 48A36 36 0 0 1 60 22"
      className="fill-none stroke-white/80"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const Ticket: Item = (props) => (
  <svg viewBox="0 0 200 100" {...props}>
    <path
      d="M12 6h122a8 8 0 0 0 16 0h38a8 8 0 0 1 8 8v72a8 8 0 0 1-8 8h-38a8 8 0 0 0-16 0H12a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z"
      fill="url(#item-paper)"
    />
    <path d="M12 6h122a8 8 0 0 0 5 7v9H4v-8a8 8 0 0 1 8-8z" fill="url(#item-coral)" />
    <path d="M142 20v62" className="stroke-night-400" strokeWidth="2.5" strokeDasharray="4 5" />
    <text x="16" y="60" className="fill-night-900 font-display" fontSize="28">
      DEL
    </text>
    <path
      d="M70 51h34m-9-7 9 7-9 7"
      className="fill-none stroke-coral-600"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M16 72h52M16 81h34M84 72h40"
      className="stroke-night-400"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M154 28v44M160 28v44M168 28v44M173 28v44M181 28v44M186 28v44"
      className="stroke-night-900"
      strokeWidth="3"
    />
  </svg>
);

export const Suitcase: Item = (props) => (
  <svg viewBox="0 0 140 130" {...props}>
    <path
      d="M48 34V18a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v16"
      className="fill-none stroke-night-700"
      strokeWidth="9"
    />
    <rect x="8" y="30" width="124" height="92" rx="16" fill="url(#item-coral)" />
    <path d="M36 30h12v92H36zM92 30h12v92H92z" className="fill-night-900/70" />
    <path d="M8 70h124" className="stroke-night-950/40" strokeWidth="3" />
    <rect x="37" y="62" width="10" height="16" rx="3" fill="url(#item-lime)" />
    <rect x="93" y="62" width="10" height="16" rx="3" fill="url(#item-lime)" />
    <path
      d="M18 48a10 10 0 0 1 10-10"
      className="fill-none stroke-white/70"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="70" cy="96" r="12" fill="url(#item-paper)" />
    <path d="M63 97l14-6-5 13-3-5z" className="fill-night-800" />
  </svg>
);

export const Camera: Item = (props) => (
  <svg viewBox="0 0 150 115" {...props}>
    <path d="M48 20l8-14h36l8 14z" fill="url(#item-night)" />
    <rect x="6" y="18" width="138" height="90" rx="16" fill="url(#item-night)" />
    <path d="M6 44h138v34H6z" fill="url(#item-coral)" />
    <circle cx="75" cy="62" r="36" fill="url(#item-paper)" />
    <circle cx="75" cy="62" r="28" className="fill-night-950" />
    <circle cx="75" cy="62" r="19" fill="url(#item-night)" />
    <circle cx="67" cy="53" r="7" className="fill-white/80" />
    <rect x="116" y="26" width="16" height="10" rx="3" fill="url(#item-lime)" />
  </svg>
);

export const Pin: Item = (props) => (
  <svg viewBox="0 0 90 120" {...props}>
    <path d="M45 116C18 78 6 64 6 44a39 39 0 0 1 78 0c0 20-12 34-39 72z" fill="url(#item-lime)" />
    <circle cx="45" cy="44" r="17" className="fill-night-900" />
    <path
      d="M17 42a28 28 0 0 1 20-26"
      className="fill-none stroke-white/80"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

const puff =
  'absolute rounded-full bg-[radial-gradient(closest-side,theme(colors.white),theme(colors.night.100)_40%,theme(colors.night.200/60%)_70%,transparent)]';

// A soft cloud made of round puffs
export function Cloud({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-[2/1] opacity-80 ${className}`}>
      <span className={`${puff} bottom-0 left-0 h-3/5 w-[30%]`} />
      <span className={`${puff} bottom-[4%] left-[14%] h-[84%] w-[42%]`} />
      <span className={`${puff} bottom-[6%] left-[36%] h-full w-1/2`} />
      <span className={`${puff} bottom-0 right-0 h-[62%] w-[32%]`} />
      <span className={`${puff} -bottom-[6%] left-[24%] h-3/5 w-1/2`} />
    </div>
  );
}
