import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, FileDown } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const sections = NAV_LINKS.map((link) =>
        document.querySelector(link.href) as HTMLElement | null
      );
      const scrollPos = window.scrollY + 160;
      let current = '';
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPos) {
          current = `#${section.id}`;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex h-14 items-center justify-between rounded-2xl border px-4 transition-all duration-300 ${
            scrolled
              ? 'border-zinc-200/90 bg-white/85 shadow-lg shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#13151A]/85 dark:shadow-black/30'
              : 'border-zinc-200/60 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-[#13151A]/60'
          }`}
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Vaidhesh Balakrishnan Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 font-serif-editorial text-lg italic text-amber-300 transition-transform group-hover:rotate-3 dark:bg-amber-400 dark:text-zinc-950">
              {PROFILE.monogram}
            </span>
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
              {PROFILE.name}
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 rounded-full bg-zinc-100/80 p-1 md:flex dark:bg-white/5"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-xs dark:bg-amber-400 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/50"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-amber-600 sm:inline-flex dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
            >
              <FileDown className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-zinc-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#13151A]/95">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white dark:bg-amber-400 dark:text-zinc-950"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
