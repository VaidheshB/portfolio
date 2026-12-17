import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE, REFEREES } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-7 shadow-sm sm:p-10 dark:border-white/10 dark:bg-[#13151A]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl dark:bg-amber-400/10"
          />

          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
                Let’s connect.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Reach out directly by email, phone, or LinkedIn for Software Engineering roles and collaborations.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-amber-600 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  CV (PDF)
                </a>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-zinc-500">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-semibold text-zinc-900 hover:text-amber-600 dark:text-white dark:hover:text-amber-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-zinc-500">Phone</p>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-semibold text-zinc-900 hover:text-amber-600 dark:text-white dark:hover:text-amber-300"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-amber-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Academic Referees */}
              <div className="border-t border-zinc-100 pt-5 dark:border-white/10">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Academic Referees
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {REFEREES.map((ref) => (
                    <div
                      key={ref.email}
                      className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3.5 dark:border-white/5 dark:bg-white/[0.02]"
                    >
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">
                        {ref.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {ref.title} · {ref.department}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-amber-600 dark:text-amber-300">
                        <a href={`mailto:${ref.email}`} className="hover:underline">
                          {ref.email}
                        </a>
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {ref.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
