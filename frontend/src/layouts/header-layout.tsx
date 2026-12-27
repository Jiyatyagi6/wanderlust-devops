import { motion } from 'framer-motion';
import ThemeToggle from '@/components/theme-toggle-button';
import AddIcon from '@/assets/svg/add-icon-white.svg';
import { useNavigate } from 'react-router-dom';
import Hero from '@/components/hero';
import Logo from '@/components/logo';

function header() {
  const navigate = useNavigate();

  return (
    <div className="relative -mt-2 h-screen max-h-[860px] min-h-[740px] overflow-hidden bg-night-950 text-night-50">
      <motion.div
        className="glass-dark absolute inset-x-4 top-6 z-10 flex justify-between rounded-full px-4 py-1 md:inset-x-16 md:px-5"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="flex items-center">
          <Logo />
        </div>
        <div className="flex items-center gap-2 md:gap-8">
          <ThemeToggle />
          <motion.button
            className="btn-brand my-1 hidden rounded-full px-5 py-2 font-semibold md:inline-block"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              navigate('/add-blog');
            }}
          >
            Create post
          </motion.button>
          <button
            className="rounded-full px-2 py-2 hover:bg-night-500/25 md:hidden"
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
