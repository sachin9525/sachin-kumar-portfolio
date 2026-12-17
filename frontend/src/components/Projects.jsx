import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Maximize2, X } from 'lucide-react';
import { PROJECT_FILTERS, projects } from '../data/projects';
import { GitHubIcon } from './BrandIcons';
import { ProjectMockup } from './ProjectMockup';
import { TiltCard } from './motion/TiltCard';
import { Reveal } from './motion/Reveal';
import {
  DURATIONS,
  EASINGS,
  VIEWPORT_ONCE,
  buttonTap,
  cardEntrance,
} from '../motion/motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              02 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Case studies &amp; shipped systems
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xl">
              Full-stack platforms, RESTful backend architecture, and responsive frontend experiences. Click any card for a closer look.
            </p>
          </Reveal>

          {/* Animated filter tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100/75 dark:bg-zinc-900/70 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={selected}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer z-10 ${
                    selected
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={EASINGS.spring}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-sm border border-zinc-200/80 dark:border-white/10 -z-10"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout={!prefersReducedMotion}
                layoutId={prefersReducedMotion ? undefined : `project-card-${project.id}`}
                variants={cardEntrance}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={VIEWPORT_ONCE}
                custom={index}
              >
                <TiltCard
                  data-cursor="view"
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${project.title} case study`}
                  className="group h-full flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/70 p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-500/[0.07] hover:border-emerald-500/35 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative z-10 space-y-5">
                    <ProjectMockup project={project} />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
                          {project.number}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                          {project.type}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                          {project.title}
                        </h3>
                        <Maximize2
                          className="w-4 h-4 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <ul className="space-y-2" aria-label={`${project.title} key features`}>
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-6 mt-6 border-t border-zinc-200/80 dark:border-white/[0.07] space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-white/[0.06]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex flex-wrap items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          whileTap={buttonTap}
                          className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 text-xs font-semibold transition-colors"
                        >
                          Live demo
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </motion.a>
                      )}
                      {project.codeUrl && (
                        <motion.a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          whileTap={buttonTap}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/15 hover:bg-zinc-100 dark:hover:bg-white/[0.06] text-zinc-900 dark:text-zinc-100 text-xs font-semibold transition-colors"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          View code
                        </motion.a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Shared-element Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.micro }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[100] bg-zinc-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain"
          >
            <motion.article
              layoutId={
                prefersReducedMotion
                  ? undefined
                  : `project-card-${selectedProject.id}`
              }
              transition={{ duration: DURATIONS.ui, ease: EASINGS.entrance }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-zinc-900 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-zinc-200/80 dark:border-white/[0.08] shrink-0">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                    {selectedProject.number} · {selectedProject.type}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileTap={buttonTap}
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study details"
                  className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>

              <div
                data-lenis-prevent
                className="modal-scroll flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 py-6 space-y-5"
              >
                <ProjectMockup project={selectedProject} disableZoom />

                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Key Capabilities &amp; Architecture
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06] text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 text-xs font-semibold transition-colors"
                      >
                        Open live demo
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.codeUrl && (
                      <a
                        href={selectedProject.codeUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 hover:bg-zinc-100 dark:hover:bg-white/[0.06] text-zinc-900 dark:text-zinc-100 text-xs font-semibold transition-colors"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        Inspect repository
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
