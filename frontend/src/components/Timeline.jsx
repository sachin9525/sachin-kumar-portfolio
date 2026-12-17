import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, TIMELINE } from '../data/portfolio';
import { DURATIONS, EASINGS, VIEWPORT_ONCE } from '../motion/motion';
import { Reveal } from './motion/Reveal';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function Timeline() {
  const timelineRef = useRef(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 70%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-white/[0.06] scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              04 / Experience &amp; Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Engineering journey
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Production full-time engineering and internship experience paired with computer science training.
            </p>
          </Reveal>

          <div ref={timelineRef} className="lg:col-span-8 relative pl-6 sm:pl-8 space-y-8">
            {/* Static subtle track */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-px bg-zinc-200 dark:bg-white/10"
            />

            {/* Scroll-linked self-drawing accent line */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: lineScaleY }
              }
              className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-gradient-to-b from-emerald-500 via-emerald-400 to-teal-400"
            />

            {TIMELINE.map((entry, index) => {
              const Icon = entry.kind === 'Experience' ? Briefcase : GraduationCap;
              const slideX = prefersReducedMotion ? 0 : index % 2 === 0 ? -24 : 24;

              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, x: slideX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: DURATIONS.section,
                    delay: index * 0.06,
                    ease: EASINGS.entrance,
                  }}
                  className="relative rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/60 p-6 shadow-sm"
                >
                  {/* Timeline node */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? undefined : { scale: 0 }}
                    whileInView={prefersReducedMotion ? undefined : { scale: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={EASINGS.spring}
                    className={`absolute -left-[32px] sm:-left-[40px] top-7 w-4 h-4 rounded-full border-2 border-white dark:border-zinc-950 ${
                      entry.current
                        ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                        : 'bg-zinc-400 dark:bg-zinc-600'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                      <Icon className="w-3 h-3" aria-hidden="true" />
                      {entry.kind}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    {entry.title}
                  </h3>
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mt-1">
                    {entry.organization}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-12 border-t border-zinc-200/80 dark:border-white/[0.06]">
          <Reveal className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 mb-6">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Certifications &amp; Training</span>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal
                key={cert.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/50 p-5"
              >
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {cert.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
