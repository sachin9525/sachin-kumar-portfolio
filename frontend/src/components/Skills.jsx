import { motion } from 'framer-motion';
import {
  Atom,
  Box,
  Code2,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import {
  STAGGER,
  VIEWPORT_ONCE,
  chipSpring,
  staggerContainer,
} from '../motion/motion';
import { Reveal } from './motion/Reveal';
import { Marquee } from './motion/Marquee';

const ICON_MAP = {
  backend: Server,
  frontend: Code2,
  database: Database,
  tools: Wrench,
};

const MARQUEE_TECHS = [
  { id: 'react', label: 'React', icon: Atom },
  { id: 'node', label: 'Node.js', icon: Server },
  { id: 'express', label: 'Express.js', icon: Layers },
  { id: 'mongo', label: 'MongoDB', icon: Database },
  { id: 'jwt', label: 'JWT Auth', icon: KeyRound },
  { id: 'tailwind', label: 'Tailwind CSS', icon: Sparkles },
  { id: 'git', label: 'Git', icon: GitBranch },
  { id: 'docker', label: 'Docker', icon: Box },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            03 / Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Core technical stack
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Pragmatic tools across backend services, frontend architecture, database modeling, and daily developer tooling.
          </p>
        </Reveal>

        {/* Infinite marquee (slows on hover) */}
        <Marquee
          items={MARQUEE_TECHS}
          renderItem={(tech) => {
            const TechIcon = tech.icon;
            return (
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/70 text-sm font-medium text-zinc-800 dark:text-zinc-200 shadow-sm hover:border-emerald-500/40 transition-colors">
                <TechIcon
                  className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{tech.label}</span>
              </div>
            );
          }}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.id] || Server;
            return (
              <Reveal
                key={group.id}
                delay={index * 0.06}
                className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/60 p-6 flex flex-col justify-between gap-6 hover:border-emerald-500/30 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>

                <motion.ul
                  variants={staggerContainer(STAGGER.fast, 0.06)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="flex flex-wrap gap-1.5"
                  aria-label={`${group.title} technologies`}
                >
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      variants={chipSpring}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-100 dark:bg-white/[0.05] text-zinc-800 dark:text-zinc-200 border border-zinc-200/70 dark:border-white/[0.06] hover:border-emerald-500/45 hover:shadow-md hover:shadow-emerald-500/10 transition-colors"
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
