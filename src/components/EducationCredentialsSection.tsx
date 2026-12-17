import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, ExternalLink, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, LEADERSHIP } from '../data/portfolio';

export function EducationCredentialsSection() {
  const [showModules, setShowModules] = useState(false);

  return (
    <section id="education" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Background
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Education & Credentials
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Education + Leadership */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#13151A]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                  {EDUCATION.period}
                </span>
              </div>

              <p className="mt-5 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                {EDUCATION.classification}
              </p>
              <h3 className="mt-1 text-xl font-bold text-zinc-900 dark:text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {EDUCATION.institution}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                {EDUCATION.partnerUniversity}
              </p>

              <button
                type="button"
                onClick={() => setShowModules((prev) => !prev)}
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                {showModules ? 'Hide module results' : 'View module results'}
                {showModules ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              {showModules && (
                <div className="mt-4 space-y-2 border-t border-zinc-100 pt-4 dark:border-white/10">
                  {EDUCATION.modules.map((mod) => (
                    <div
                      key={mod.name}
                      className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 dark:bg-white/[0.03]"
                    >
                      <div>
                        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          {mod.name}
                        </p>
                        <p className="font-mono text-[10px] text-zinc-500">
                          {mod.level}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        {mod.score}/100
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Leadership */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#13151A]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  Extra-Curricular Leadership
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {LEADERSHIP.map((item) => (
                  <div
                    key={item.role}
                    className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 dark:border-white/5 dark:bg-white/[0.03]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                      {item.organization}
                    </p>
                    <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Verified Certifications */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs lg:col-span-7 dark:border-white/10 dark:bg-[#13151A]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Certifications
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Verified credentials with direct issuer links
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 transition-all hover:border-amber-500/50 hover:bg-amber-500/[0.04] dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-amber-400/40"
                >
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 transition-colors group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-300">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {cert.issuer} · {cert.year}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {cert.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition-colors group-hover:border-amber-500/40 group-hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:group-hover:text-amber-300">
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
