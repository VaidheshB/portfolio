import { Cloud, Code2, Database, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { SKILL_GROUPS, SOFT_SKILLS } from '../data/portfolio';

const ICONS = [Code2, Layers, Cloud, Database, ShieldCheck];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Skills & Tech Stack
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={group.title}
                className="group rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 dark:border-white/10 dark:bg-[#13151A] dark:hover:border-amber-400/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white dark:text-amber-400 dark:group-hover:bg-amber-400 dark:group-hover:text-zinc-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-amber-500/50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Soft Skills Card */}
          <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-white to-stone-50 p-6 shadow-xs dark:border-amber-400/20 dark:from-amber-500/10 dark:via-[#15171D] dark:to-[#13151A]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-white dark:bg-amber-400 dark:text-zinc-950">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                Collaboration & Leadership
              </h3>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {SOFT_SKILLS.map((soft) => (
                <span
                  key={soft}
                  className="rounded-xl border border-amber-500/25 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200"
                >
                  {soft}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
