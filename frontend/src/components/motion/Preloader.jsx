import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASINGS } from '../../motion/motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const SESSION_KEY = 'sachin-preloader-seen';

/**
 * Minimal once-per-session intro (~1.3s) with a sleek emblem progress ring,
 * crisp "SK." typography, percentage counter, and upward curtain reveal.
 */
export function Preloader() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem(SESSION_KEY);
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReducedMotion) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      setVisible(false);
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 1150;
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, '1');
        setTimeout(() => {
          document.body.style.overflow = '';
          setVisible(false);
        }, 160);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = '';
    };
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: EASINGS.exit },
          }}
          className="fixed inset-0 z-[120] bg-[#09090b] text-white flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Subtle ambient emerald glow */}
          <div className="absolute w-72 h-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASINGS.entrance }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Emblem badge with animated border ring */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="absolute inset-0 w-full h-full -rotate-90" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="74"
                  height="74"
                  rx="20"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <motion.rect
                  x="3"
                  y="3"
                  width="74"
                  height="74"
                  rx="20"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: EASINGS.entrance }}
                />
              </svg>

              <span className="font-display text-2xl font-bold tracking-tight text-white">
                SK<span className="text-emerald-400">.</span>
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400">
                <span>Sachin Kumar</span>
                <span className="text-zinc-600">·</span>
                <span className="text-emerald-400 tabular-nums w-9 text-right">
                  {String(percent).padStart(2, '0')}%
                </span>
              </div>

              <div className="w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ transform: `scaleX(${percent / 100})` }}
                  className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 to-teal-400 transition-transform duration-75"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
