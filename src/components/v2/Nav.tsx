import { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '@/lib/content';

const sections = [
  { label: '01 work', href: '#work' },
  { label: '02 stack', href: '#stack' },
  { label: '03 about', href: '#about' },
  { label: '04 contact', href: '#contact' },
];

interface NavProps {
  registerSection: (id: string, el: HTMLDivElement | null) => void;
}

export const Nav = ({ registerSection }: NavProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('work');
  const [observedElements, setObservedElements] = useState<Record<string, HTMLDivElement | null>>({});
  const reduced = useReducedMotion();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    Object.values(observedElements).forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [observedElements]);

  const rail = (
    <aside className="fixed left-0 top-0 h-full w-56 bg-[var(--v2-ink)] border-r border-[var(--v2-line)] z-50 flex flex-col pt-6 px-4 hidden lg:flex">
      <a href="#home" className="font-sans font-extrabold text-xl tracking-tight mb-10" style={{ color: 'var(--v2-text)' }}>
        ashish
      </a>
      <nav className="flex flex-col gap-1">
        {sections.map((s) => {
          const id = s.href.replace('#', '');
          const isActive = active === id;
          return (
            <a
              key={s.label}
              href={s.href}
              className={`v2-mono flex items-center gap-2 px-3 py-2 rounded text-xs tracking-wider uppercase transition-colors focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)] ${
                isActive ? 'text-[var(--v2-accent)] bg-[var(--v2-accent-dim)]' : 'text-[var(--v2-muted)] hover:text-[var(--v2-text)]'
              }`}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--v2-accent)]" />
              )}
              {s.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );

  return (
    <>
      {rail}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[var(--v2-ink)] border-b border-[var(--v2-line)]">
        <motion.div
          {...(reduced ? {} : { initial: { y: -100 }, animate: { y: 0 }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } })}
          className="flex items-center justify-between px-6 sm:px-10 h-14"
        >
          <a href="#home" className="font-sans font-extrabold text-lg tracking-tight lg:hidden" style={{ color: 'var(--v2-text)' }}>ashish</a>
          <div className="hidden sm:flex items-center gap-6">
            {sections.map((s) => {
              const id = s.href.replace('#', '');
              const isActive = active === id;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  className={`v2-mono text-xs tracking-wider uppercase focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)] ${
                    isActive ? 'text-[var(--v2-accent)]' : 'text-[var(--v2-muted)]'
                  }`}
                  style={{ color: isActive ? 'var(--v2-accent)' : 'var(--v2-muted)' }}
                >
                  {s.label}
                </a>
              );
            })}
            <a href={profile.resumePath} download className="v2-mono text-xs tracking-wider uppercase px-3 py-1 rounded border border-[var(--v2-line)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>cv</a>
          </div>
          <button onClick={() => setMenuOpen(true)} className="sm:hidden focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }} aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
        </motion.div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[var(--v2-ink)] flex flex-col items-center justify-center gap-6"
            onClick={() => setMenuOpen(false)}
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }} aria-label="Close menu">
              <X className="w-6 h-6" />
            </button>
            {sections.map((s) => (
              <a key={s.label} href={s.href} onClick={() => setMenuOpen(false)} className="v2-mono text-2xl focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }}>{s.label}</a>
            ))}
            <a href={profile.resumePath} download onClick={() => setMenuOpen(false)} className="mt-4 v2-mono text-sm tracking-wider uppercase px-4 py-2 rounded border border-[var(--v2-line)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>cv</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
