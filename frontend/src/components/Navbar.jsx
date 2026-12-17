import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  DURATIONS,
  EASINGS,
  STAGGER,
  buttonTap,
  fadeUp,
  staggerContainer,
} from '../motion/motion';
import { Magnetic } from './motion/Magnetic';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeId, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const { prefersReducedMotion } = useDeviceCapabilities();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 20);

    if (mobileOpen || prefersReducedMotion) {
      setHidden(false);
      return;
    }

    if (latest > 120 && latest > previous + 4) {
      setHidden(true);
    } else if (latest < previous - 4 || latest <= 120) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: DURATIONS.ui, ease: EASINGS.entrance }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/[0.08] shadow-sm shadow-black/[0.03]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-display font-bold text-lg tracking-tight text-zinc-950 dark:text-white group"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 dark:border-white/15 flex items-center justify-center text-xs font-mono text-white transition-transform duration-200 group-hover:scale-105">
              SK<span className="text-emerald-400">.</span>
            </span>
            <span className="hidden sm:inline text-sm font-semibold">{PROFILE.name}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-100/75 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-underline"
                      transition={EASINGS.spring}
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-emerald-600 dark:bg-emerald-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={buttonTap}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </motion.button>

            <Magnetic className="hidden sm:inline-block">
              <motion.a
                href={PROFILE.resumeUrl}
                download
                whileHover={{ y: -1 }}
                whileTap={buttonTap}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Resume
              </motion.a>
            </Magnetic>

            <motion.button
              type="button"
              whileTap={buttonTap}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              className="md:hidden w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] flex items-center justify-center text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.ui, ease: EASINGS.entrance }}
            className="fixed inset-0 z-40 md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl flex flex-col justify-center px-8"
          >
            <motion.nav
              variants={staggerContainer(STAGGER.fast, 0.08)}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    variants={fadeUp}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline gap-4 py-2 font-display text-3xl font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    <span className="text-xs font-mono text-zinc-400">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}

              <motion.div variants={fadeUp} className="pt-6">
                <a
                  href={PROFILE.resumeUrl}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Resume
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
