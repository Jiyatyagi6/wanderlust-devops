import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/section-heading';
import { Destination, FACTS_CHECKED, destinations } from '@/constants/destinations';

function Details({ place }: { place: Destination }) {
  return (
    <div className="p-5 md:p-7">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {place.facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs font-semibold text-coral-700 dark:text-coral-400">{label}</dt>
            <dd className="mt-0.5 text-sm text-light-title dark:text-dark-title">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 grid gap-6 border-t border-night-500/20 pt-6 sm:grid-cols-2">
        {place.guide.map(({ title, items }) => (
          <div key={title}>
            <h4 className="font-semibold text-light-title dark:text-dark-title">{title}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-light-description marker:text-coral-500 dark:text-dark-description">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded-xl bg-spark-200 p-4 text-sm text-night-900 dark:bg-spark-800 dark:text-night-50">
        <strong>Tip: </strong>
        {place.tip}
      </p>
      {place.sources.length > 0 && (
        <p className="mt-4 text-xs text-light-info dark:text-dark-info">
          Sources:{' '}
          {place.sources.map(({ label, url }, index) => (
            <span key={url}>
              {index > 0 && ', '}
              <a href={url} target="_blank" rel="noreferrer" className="text-link">
                {label}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export default function DestinationGuide() {
  const [open, setOpen] = useState(destinations[0].name);
  const place = destinations.find(({ name }) => name === open) ?? destinations[0];

  return (
    <section id="destinations" className="page-width section">
      <SectionHeading label="Destination guide" title="Know the place before you go">
        Four places and three trip ideas. Choose one to see when to go, what to see, what to eat and
        one useful tip. Facts checked in {FACTS_CHECKED}.
      </SectionHeading>

      <div className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 py-2 md:mx-0 md:grid md:grid-cols-4 md:px-0 lg:grid-cols-7">
        {destinations.map(({ name, image, kind }) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === open}
            aria-controls="guide-details"
            onClick={() => setOpen(name)}
            className={`group relative h-36 w-36 shrink-0 snap-start overflow-hidden rounded-2xl text-left ring-offset-2 ring-offset-night-100 transition dark:ring-offset-night-900 md:w-auto ${
              name === open ? 'ring-2 ring-coral-500' : 'opacity-80 hover:opacity-100'
            }`}
          >
            <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-night-950/95 via-night-950/40 to-transparent" />
            <span className="absolute inset-x-3 bottom-3 text-night-50">
              <span className="block text-xs text-night-200">
                {kind === 'place' ? 'Place' : 'Trip idea'}
              </span>
              <span className="block font-semibold leading-tight">{name}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.article
        key={place.name}
        id="guide-details"
        aria-live="polite"
        className="glass mt-5 grid overflow-hidden rounded-3xl lg:grid-cols-[2fr_3fr]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="relative h-56 lg:h-full">
          <img
            src={place.image}
            alt={place.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-night-950/20 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 text-night-50">
            <h3 className="font-display text-4xl">{place.name}</h3>
            <p className="mt-1 text-night-200">{place.tagline}</p>
          </div>
        </div>
        <Details place={place} />
      </motion.article>
    </section>
  );
}
