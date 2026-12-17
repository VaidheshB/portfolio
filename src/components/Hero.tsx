import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-400/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-500/5"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & Intro */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{PROFILE.discipline}</span>
              <span className="text-zinc-400">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3 text-amber-500" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl sm:leading-[1.05] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-tagline text-xl font-medium tracking-tight text-zinc-600 sm:text-3xl dark:text-amber-200/90">
              Designing clean backends, interfaces, and connected systems.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-zinc-900/10 transition-all hover:-translate-y-0.5 hover:bg-amber-600 dark:bg-amber-400 dark:text-zinc-950 dark:shadow-amber-400/10 dark:hover:bg-amber-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE.cvPath}
                download="Vaidhesh_Balakrishnan_CV.pdf"
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 bg-white/80 px-5 py-3.5 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-zinc-400 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-white/30"
              >
                <FileText className="h-4 w-4 text-amber-500" />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-amber-500/50 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/50 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-amber-500" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-amber-500/50 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/50 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-amber-500" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-amber-500/50 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/50 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-amber-500" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Layered Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Tilted backing frame for visual depth */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-3xl border border-amber-500/30 bg-amber-500/10 dark:border-amber-400/20 dark:bg-amber-400/5"
              />

              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3.5 shadow-xl shadow-zinc-900/10 transition-transform duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-[#17191F] dark:shadow-black/50">
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-white">
                  <img
                    src={PROFILE.photoPath}
                    alt="Vaidhesh Balakrishnan"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl bg-zinc-50 px-4 py-3 dark:bg-white/[0.04]">
                  <div>
                    <p className="text-xs font-bold text-zinc-900 dark:text-white">
                      Virtusa · Paycor Intern
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      IIT · University of Westminster
                    </p>
                  </div>
                  <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    1st Class
                  </span>
                </div>
              </div>

              {/* Subtle floating corner chip */}
              <div className="animate-float-slow absolute -bottom-4 -left-4 hidden rounded-2xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md sm:block dark:border-white/10 dark:bg-[#1A1C23]/95">
                <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  CORE STACK
                </p>
                <p className="text-xs font-bold text-zinc-900 dark:text-amber-300">
                  C# · .NET · React · Azure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
