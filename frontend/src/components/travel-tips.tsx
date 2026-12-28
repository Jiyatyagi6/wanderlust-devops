import Reveal from '@/components/reveal';
import SectionHeading from '@/components/section-heading';
import { travelTips } from '@/constants/travel-info';

export default function TravelTips() {
  return (
    <section id="tips" className="page-width section">
      <SectionHeading label="Travel tips" title="Six things that make a trip easier">
        Short advice for any destination.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {travelTips.map(({ title, points, source }) => (
          <Reveal key={title} className="glass flex flex-col rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-light-title dark:text-dark-title">{title}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-light-description marker:text-coral-500 dark:text-dark-description">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {source && (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-auto pt-4 text-xs"
              >
                Source: {source.label}
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
