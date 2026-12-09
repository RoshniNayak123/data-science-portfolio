import { ArrowUpRight, Clock, CheckCircle2, X, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type ProjectFilter = 'All' | 'Completed' | 'Upcoming';

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === filter);

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-indigo-300">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex items-center gap-1 p-1 rounded-xl border border-slate-800/80 bg-[#0B1020] self-start md:self-auto"
          >
            {(['All', 'Completed', 'Upcoming'] as ProjectFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab === 'All' ? 'All Projects' : tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isUpcoming = project.status === 'Upcoming';
            const imgFailed = failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/50 transition-colors duration-200 overflow-hidden"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#080C18] border-b border-slate-800/80">
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0F1730] via-[#0A0F1F] to-[#171230] flex items-center justify-center p-6">
                      <span className="font-display text-sm font-semibold text-slate-300 text-center">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400">{project.domain}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium shrink-0 ${
                        isUpcoming ? 'text-amber-300' : 'text-indigo-300'
                      }`}
                    >
                      {isUpcoming ? (
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-white group-hover:text-indigo-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-800/80">
                    <p className="text-xs font-mono text-slate-300 leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg bg-[#121A33] hover:bg-indigo-600/80 border border-slate-700/80 hover:border-indigo-500/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded px-1 py-1"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-slate-700/80 bg-[#0B1020] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-[#080C18] border-b border-slate-800/80">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F1730] via-[#0A0F1F] to-[#171230] flex items-center justify-center">
                  <span className="font-display text-base font-semibold text-slate-300">
                    {selectedProject.title}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-[#050811]/85 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-400">{selectedProject.domain}</span>
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    selectedProject.status === 'Upcoming'
                      ? 'text-amber-300'
                      : 'text-indigo-300'
                  }`}
                >
                  {selectedProject.status === 'Upcoming' ? (
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {selectedProject.status === 'Upcoming'
                      ? 'Upcoming (In Development)'
                      : 'Completed Project'}
                  </span>
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <h4 className="text-xs font-semibold text-slate-400">
                  Architecture &amp; Pipeline Overview
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.architectureSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <span className="font-mono text-xs text-indigo-300 tabular-nums mt-0.5">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">Technologies Used</p>
                  <p className="mt-1 text-xs font-mono text-indigo-200">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
