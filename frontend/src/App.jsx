import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { PortfolioSkeleton } from './components/PortfolioSkeleton';
import { Preloader } from './components/motion/Preloader';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { CustomCursor } from './components/motion/CustomCursor';
import { pageTransition } from './motion/motion';

const Projects = lazy(() =>
  import('./components/Projects').then((mod) => ({ default: mod.Projects })),
);
const Skills = lazy(() =>
  import('./components/Skills').then((mod) => ({ default: mod.Skills })),
);
const Timeline = lazy(() =>
  import('./components/Timeline').then((mod) => ({ default: mod.Timeline })),
);
const Contact = lazy(() =>
  import('./components/Contact').then((mod) => ({ default: mod.Contact })),
);
const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer })),
);
const NotFound = lazy(() =>
  import('./components/NotFound').then((mod) => ({ default: mod.NotFound })),
);

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];
const VALID_HASHES = new Set([
  '#home',
  '#about',
  '#projects',
  '#skills',
  '#experience',
  '#contact',
  '#main-content',
]);

function isValidRoute(pathname, hash) {
  const isHome = pathname === '/' || pathname === '/index.html';
  if (!isHome) return false;
  if (!hash) return true;
  return VALID_HASHES.has(hash);
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(SECTION_IDS);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useSmoothScroll({ enabled: !prefersReducedMotion });

  const [locationState, setLocationState] = useState(() =>
    typeof window !== 'undefined'
      ? { pathname: window.location.pathname, hash: window.location.hash }
      : { pathname: '/', hash: '' },
  );

  useEffect(() => {
    const syncLocation = () => {
      setLocationState({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  const handleResetRoute = () => {
    window.history.pushState({}, '', '/');
    setLocationState({ pathname: '/', hash: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validRoute = isValidRoute(locationState.pathname, locationState.hash);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <ScrollProgress />
      <CustomCursor />

      {/* Subtle film-grain depth overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-[0.028] dark:opacity-[0.035]"
      />

      <AnimatePresence mode="wait">
        {!validRoute ? (
          <motion.div
            key="not-found"
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Suspense fallback={<PortfolioSkeleton />}>
              <NotFound onReset={handleResetRoute} />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-home"
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-700 focus:text-white focus:text-sm focus:font-semibold"
            >
              Skip to main content
            </a>

            <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />

            <main id="main-content">
              <Hero />
              <About />
              <Suspense
                fallback={
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
                    <div className="h-8 w-48 rounded-lg skeleton-shimmer" />
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="h-80 rounded-2xl skeleton-shimmer" />
                      <div className="h-80 rounded-2xl skeleton-shimmer" />
                    </div>
                  </div>
                }
              >
                <Projects />
                <Skills />
                <Timeline />
                <Contact />
                <Footer />
              </Suspense>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
