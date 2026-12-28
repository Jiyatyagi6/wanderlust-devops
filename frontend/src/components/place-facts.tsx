import type { Destination } from '@/constants/destinations';

// Four short facts about a place, and one thing that is good to know
export default function PlaceFacts({ place }: { place: Destination }) {
  return (
    <div className="glass-dark rounded-2xl p-4 text-left lg:p-5">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1 lg:gap-y-2.5">
        {place.facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs font-medium text-spark-300">{label}</dt>
            <dd className="text-sm leading-snug text-night-50">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-white/15 mt-3 border-t pt-3 text-sm leading-snug text-night-200">
        <span className="font-semibold text-coral-300">Did you know? </span>
        {place.goodToKnow}
      </p>
    </div>
  );
}
