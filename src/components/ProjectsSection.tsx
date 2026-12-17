import { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Projects
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            A collection of full-stack cloud platforms, edge AI security systems, and interactive applications.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-white/10 dark:bg-[#13151A] dark:hover:border-amber-400/40 dark:hover:shadow-black/40"
            >
              <div>
                <ProjectArtwork projectId={project.id} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                    {project.index}
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-300">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {project.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:text-amber-600 dark:text-amber-300 dark:hover:text-amber-200"
                  >
                    View Architecture
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Architecture Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#15171D]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
              {selected.index} · {selected.period}
            </span>

            <h3
              id="project-modal-title"
              className="mt-2 pr-10 text-2xl font-extrabold text-zinc-900 dark:text-white"
            >
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {selected.subtitle}
            </p>

            <div className="mt-5">
              <ProjectArtwork projectId={selected.id} />
            </div>

            <div className="mt-5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Architecture Overview
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                {selected.architectureNote}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Implementation Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selected.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {selected.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-600 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
                >
                  <Github className="h-4 w-4" />
                  GitHub Profile
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
