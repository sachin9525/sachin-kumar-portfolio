import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Magnetic } from './motion/Magnetic';
import { buttonTap } from '../motion/motion';

export function Footer() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.06] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Magnetic>
              <motion.a
                whileTap={buttonTap}
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 hover:border-emerald-500/40 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </motion.a>
            </Magnetic>

            <Magnetic>
              <motion.a
                whileTap={buttonTap}
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 hover:border-emerald-500/40 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </motion.a>
            </Magnetic>

            <Magnetic>
              <motion.a
                whileTap={buttonTap}
                href={`mailto:${PROFILE.email}`}
                aria-label="Send direct email"
                className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-white/10 hover:border-emerald-500/40 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </motion.a>
            </Magnetic>
          </div>

          <Magnetic>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={buttonTap}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="relative overflow-hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 transition-colors cursor-pointer"
            >
              {/* Scroll progress fill */}
              <motion.span
                aria-hidden="true"
                style={{ scaleX: smoothProgress }}
                className="absolute inset-0 origin-left bg-emerald-500/15 dark:bg-emerald-500/20 pointer-events-none"
              />
              <span className="relative z-10">Back to top</span>
              <ArrowUp className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
