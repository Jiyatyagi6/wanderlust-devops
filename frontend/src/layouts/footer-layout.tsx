import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LogoPlane } from '@/components/logo';

const name = 'WanderLust';

function footer() {
  const newDate = new Date();
  const year = newDate.getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-coral-500/40 bg-night-950 px-4 pt-10 text-night-50 md:px-16 md:pt-16">
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/2 -ml-[45vw] h-80 w-[90vw] rounded-full bg-coral-600/40 blur-3xl"
      />
      <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="group flex items-center gap-4">
          <LogoPlane className="h-24 w-24 shrink-0" />
          <p className="max-w-xs font-display text-2xl leading-snug">
            Where will your next story begin?
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-base">
          <Link to="/" className="transition-colors hover:text-coral-400">
            Home
          </Link>
          <Link to="/add-blog" className="transition-colors hover:text-coral-400">
            Write a story
          </Link>
          <button
            type="button"
            className="glass-dark rounded-full px-5 py-2 transition-colors hover:bg-coral-500 hover:text-night-950"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </nav>
      </div>

      {/* The name across the whole width: letters rise into view, and lift under the mouse */}
      <motion.div
        role="img"
        aria-label={name}
        className="text-depth relative mt-8 flex justify-center overflow-hidden font-display text-[16.3vw] leading-[1.05]"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {name.split('').map((letter, index) => (
          <motion.span
            key={index}
            aria-hidden="true"
            className={`transition-colors duration-300 hover:text-coral-300 ${
              index < 6 ? 'text-night-200' : 'text-coral-500'
            }`}
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            whileHover={{ y: '-6%' }}
            transition={{ type: 'spring', stiffness: 90, damping: 15 }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>

      <div className="relative border-t border-white/10 py-4 text-center text-sm text-night-300">
        <span className="mr-2">&copy;</span>
        {year} All Rights Reserved
      </div>
    </footer>
  );
}

export default footer;
