import { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import HomePage from '@/pages/home-page';
import AddBlog from '@/pages/add-blog';
import DetailsPage from '@/pages/details-page';
import GlassBackground from '@/components/glass-background';
import Intro from '@/components/intro';
import Footer from '@/layouts/footer-layout';
import AboutPage from '@/pages/about-page';
import NotFound from '@/pages/not-found-page';
import SignIn from '@/pages/signin-page';
import SignUp from '@/pages/signup-page';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-1.5 origin-left bg-gradient-to-r from-coral-600 via-coral-400 to-spark-400"
      style={{ scaleX }}
    />
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div
        key={location.pathname}
        className="flex flex-1 flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/">
            <Route index element={<HomePage />} />
            <Route path="add-blog" element={<AddBlog />} />
            <Route path="details-page/:title/:postId" element={<DetailsPage />} />
            <Route path="signin" element={<SignIn />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

// Pages without the theme switch must also open in the saved theme
function useSavedTheme() {
  useLayoutEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);
}

function App() {
  useSavedTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Intro />
        <GlassBackground />
        <ScrollProgress />
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
