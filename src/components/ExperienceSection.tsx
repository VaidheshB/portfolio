import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

const FOCUS_TAGS = [
  { label: 'All Highlights', matchIndex: null },
  { label: 'ASP.NET APIs & Dapper', matchIndex: 0 },
  { label: 'Azure Functions', matchIndex: 1 },
  { label: 'UI Modules', matchIndex: 2 },
  { label: 'API Security', matchIndex: 3 },
];

export function ExperienceSection() {
  const [activeTag, setActiveTag] = useState<number | null>(null);

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Experience
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Industry Experience
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FOCUS_TAGS.map((tag) => {
              const selected = activeTag === tag.matchIndex;
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => setActiveTag(tag.matchIndex)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    selected
                      ? 'bg-zinc-900 text-white dark:bg-amber-400 dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white/70 text-zinc-600 hover:border-amber-500/40 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#13151A]"
          >
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Summary Column */}
              <div className="flex flex-col justify-between border-b border-zinc-100 pb-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0 dark:border-white/10">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                        {exp.company}
                      </span>
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                        {exp.role}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-amber-500" />
                    {exp.period}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Project: {exp.project}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {exp.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Highlights Column */}
              <div className="lg:col-span-7">
                <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Key Contributions
                </p>
                <ul className="space-y-3">
                  {exp.highlights.map((item, idx) => {
                    const isFocused = activeTag === null || activeTag === idx;
                    return (
                      <li
                        key={item}
                        className={`flex items-start gap-3 rounded-2xl border p-3.5 text-sm leading-relaxed transition-all duration-200 ${
                          activeTag === idx
                            ? 'border-amber-500/50 bg-amber-500/10 text-zinc-900 dark:text-white'
                            : isFocused
                              ? 'border-zinc-100 bg-zinc-50/70 text-zinc-700 dark:border-white/5 dark:bg-white/[0.02] dark:text-zinc-300'
                              : 'border-transparent bg-transparent text-zinc-400 opacity-50 dark:text-zinc-600'
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
