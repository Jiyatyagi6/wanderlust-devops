import SectionHeading from '@/components/section-heading';
import { questions } from '@/constants/travel-info';

export default function Faq() {
  return (
    <section id="faq" className="page-width section grid gap-x-12 lg:grid-cols-[1fr_2fr]">
      <SectionHeading label="Questions" title="Good to know">
        Short answers to common questions about travel and this website.
      </SectionHeading>
      <div className="glass divide-y divide-night-500/20 rounded-2xl px-6">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-light-title dark:text-dark-title [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-coral-600 transition-transform group-open:rotate-45 dark:text-coral-400"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-2xl text-light-description dark:text-dark-description">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
