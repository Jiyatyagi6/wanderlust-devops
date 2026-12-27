import { motion } from 'framer-motion';
import ThemeToggle from '@/components/theme-toggle-button';
import AddIcon from '@/assets/svg/add-icon-white.svg';
import { useNavigate } from 'react-router-dom';
import Hero from '@/components/hero';

function header() {
  const navigate = useNavigate();

  return (
    <div className="relative -mt-2 h-screen max-h-[860px] min-h-[740px] overflow-hidden bg-zinc-950 text-zinc-50">
      <motion.div
        className="glass-dark absolute inset-x-4 top-6 z-10 flex justify-between rounded-full px-5 py-1 md:inset-x-16"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex cursor-text items-center">
          {/* One word, coloured white and then orange */}
          <span className="bg-gradient-to-r from-zinc-50 from-[64%] to-orange-400 to-[64%] bg-clip-text font-display text-2xl text-transparent">
            WanderLust
          </span>
        </div>
        <div className="flex items-center gap-2 md:gap-8">
          <ThemeToggle />
          <motion.button
            className="btn-orange my-1 hidden rounded-full px-5 py-2 font-semibold md:inline-block"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              navigate('/add-blog');
            }}
          >
            Create post
          </motion.button>
          <button
            className="rounded-full px-2 py-2 hover:bg-slate-500/25 md:hidden"
            onClick={() => {
              navigate('/add-blog');
            }}
          >
            <img className="h-10 w-10" src={AddIcon} />
          </button>
        </div>
      </motion.div>
      <Hero />
    </div>
  );
}

export default header;
