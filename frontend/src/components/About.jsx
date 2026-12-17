import { useEffect, useRef } from 'react';
import { PROFILE, QUICK_STATS } from '../data/portfolio';
import { Reveal } from './motion/Reveal';
import { Counter } from './motion/Counter';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function About() {
  const containerRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    let ctx = null;
    let cancelled = false;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled || !containerRef.current) return;

        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          const words = containerRef.current.querySelectorAll('.about-word');
          if (!words.length) return;

          gsap.fromTo(
            words,
            { opacity: 0.22 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 78%',
                end: 'bottom 62%',
                scrub: 0.6,
              },
            },
          );
        }, containerRef);
      } catch {
        // Leave words at full opacity if GSAP fails to load
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              01 / About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
              {PROFILE.aboutLead}
            </h2>
          </Reveal>

          <div className="lg:col-span-7 space-y-8">
            <div
              ref={containerRef}
              className="space-y-4 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed"
            >
              {PROFILE.aboutParagraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>
                  {paragraph.split(' ').map((word, wIdx) => (
                    <span
                      key={`${pIdx}-${wIdx}`}
                      className={prefersReducedMotion ? undefined : 'about-word'}
                    >
                      {word}{' '}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {QUICK_STATS.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={idx * 0.06}
                  className="p-4 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/60 shadow-sm"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    <Counter value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    {stat.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
