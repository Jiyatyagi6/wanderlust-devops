import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FACTS_CHECKED } from '@/constants/destinations';
import PageLayout from '@/layouts/page-layout';

const parts = [
  { name: 'Website', tools: 'React, TypeScript, Tailwind CSS and Framer Motion' },
  { name: 'Server', tools: 'Node.js and Express' },
  { name: 'Database', tools: 'MongoDB' },
  { name: 'Packaging', tools: 'Docker and Docker Compose' },
];

const steps = [
  { name: 'Push', text: 'New code goes to GitHub.' },
  { name: 'Check the code', text: 'Jenkins starts, and SonarQube looks for bugs and weak spots.' },
  { name: 'Scan for risks', text: 'Trivy looks for known security problems in the packages.' },
  { name: 'Build', text: 'Docker packs the website and the server into images.' },
  { name: 'Deploy', text: 'The new version replaces the old one.' },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="glass rounded-3xl p-6 md:p-8">
      <h2 className="font-display text-2xl text-light-title dark:text-dark-title md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-light-description dark:text-dark-description">
        {children}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageLayout
      title="About this website"
      intro="A demo travel blog, built to learn how modern websites are made, checked and delivered."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Block title="What you find here">
          <p>
            Short guides with checked facts, practical travel tips, and stories that anyone can
            write. The first stories are examples that came with the project.
          </p>
          <p>
            It is a learning project and not a travel company: nothing is sold here, and no trips
            can be booked.
          </p>
          <p>
            <Link to="/#destinations" className="text-link">
              See the destination guide
            </Link>
          </p>
        </Block>
        <Block title="How we check facts">
          <p>
            Facts about countries, seasons, health and safety were compared with public sources in{' '}
            {FACTS_CHECKED}, for example UNESCO, the CDC, Transport for London and Wikivoyage. The
            guides link to them.
          </p>
          <p>
            Rules and prices change. Always check official websites before you book or travel.
            Stories are written by visitors, and nobody checks them.
          </p>
        </Block>
        <Block title="How it is built">
          <dl className="space-y-3">
            {parts.map(({ name, tools }) => (
              <div key={name}>
                <dt className="font-semibold text-light-title dark:text-dark-title">{name}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
          <p>
            It started from the open project{' '}
            <a
              href="https://github.com/NotHarshhaa/DevOps-Projects"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              DevOps-Projects
            </a>
            , number 39. The sample photos and stories come from there.
          </p>
        </Block>
        <Block title="From code to website">
          <ol className="space-y-4">
            {steps.map(({ name, text }, index) => (
              <li key={name} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral-500 font-semibold text-night-950">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-light-title dark:text-dark-title">{name}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>
      </div>
    </PageLayout>
  );
}
