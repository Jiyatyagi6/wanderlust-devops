import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogoPlane } from '@/components/logo';

const name = 'WanderLust';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Destinations', to: '/#destinations' },
      { label: 'Travel tips', to: '/#tips' },
      { label: 'Questions', to: '/#faq' },
    ],
  },
  {
    title: 'Stories',
    links: [
      { label: 'Read stories', to: '/#stories' },
      { label: 'Write a story', to: '/add-blog' },
    ],
  },
  {
    title: 'Project',
    links: [{ label: 'About this website', to: '/about' }],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-coral-500/40 bg-night-950 pt-12 text-night-50">
      <div className="page-width relative grid gap-10 md:grid-cols-[2fr_3fr]">
        <div className="flex items-start gap-4">
          <LogoPlane className="h-20 w-20 shrink-0" />
          <div>
            <p className="font-display text-2xl leading-snug">Where will your next story begin?</p>
            <p className="mt-2 max-w-xs text-sm text-night-300">
              Travel guides with checked facts, and stories that anyone can write.
            </p>
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-3 font-semibold">{title}</h2>
              <ul className="space-y-2.5 text-night-300">
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="transition-colors hover:text-coral-300">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* The name across the page: the letters rise into view */}
      <motion.div
        role="img"
        aria-label={name}
        className="text-depth relative mt-10 flex justify-center overflow-hidden font-display text-[13vw] leading-[1.05]"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.04 }}
      >
        {name.split('').map((letter, index) => (
          <motion.span
            key={index}
            aria-hidden="true"
            className={index < 6 ? 'text-night-200' : 'text-coral-500'}
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>

      <div className="page-width relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 text-sm text-night-300">
        <span>{new Date().getFullYear()} · A demo travel blog and DevOps project</span>
        <button
          type="button"
          className="rounded-full px-3 py-2 transition-colors hover:text-coral-300"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
