import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '@/lib/content';

const links = [
  { label: 'work', href: '#work' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      {reduced ? (
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-[rgba(9,9,11,0.85)] v2-nav backdrop-blur-md border-b border-[var(--v2-line)]' : 'bg-transparent'}`}
        >
          <nav className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 h-16 sm:h-20 flex items-center justify-between">
            <a href="#home" className="font-serif text-xl sm:text-2xl tracking-tight" style={{ color: 'var(--v2-text)' }}>
              ashish
            </a>
            <div className="hidden sm:flex items-center gap-8">
              {links.map((l) => (
                <a key={l.label} href={l.href} className="text-sm tracking-widest uppercase focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>
                  {l.label}
                </a>
              ))}
              <a href={profile.resumePath} download className="ml-2 text-xs tracking-widest uppercase px-3 py-1.5 rounded border border-[var(--v2-line)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>
                cv
              </a>
            </div>
            <button onClick={() => setMenuOpen(true)} className="sm:hidden focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }}>
              <Menu className="w-5 h-5" />
            </button>
          </nav>
        </header>
      ) : (
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-[rgba(9,9,11,0.85)] v2-nav backdrop-blur-md border-b border-[var(--v2-line)]' : 'bg-transparent'}`}
        >
          <nav className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 h-16 sm:h-20 flex items-center justify-between">
            <a href="#home" className="font-serif text-xl sm:text-2xl tracking-tight" style={{ color: 'var(--v2-text)' }}>
              ashish
            </a>
            <div className="flex-1 flex justify-center">
              <div className="hidden sm:flex items-center gap-8">
                {links.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm tracking-widest uppercase focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href={profile.resumePath} download className="text-xs tracking-widest uppercase px-3 py-1.5 rounded border border-[var(--v2-line)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>
                cv
              </a>
              <button onClick={() => setMenuOpen(true)} className="sm:hidden focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }}>
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </motion.header>
      )}

      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 bg-[rgba(9,9,11,0.95)] flex items-center justify-center"
            onClick={() => setMenuOpen(false)}
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }}>
              <X className="w-6 h-6" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="font-serif text-2xl sm:text-3xl focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-text)' }}>
                  {l.label}
                </a>
              ))}
              <a href={profile.resumePath} download className="mt-4 text-sm tracking-widest uppercase px-4 py-2 rounded border border-[var(--v2-line)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-muted)' }}>
                cv
              </a>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
