import React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE, fadeUp, stagger } from './motion';
import { profile } from '@/lib/content';
import { Mono } from './primitives';

const Hero = () => {
  const reduced = useReducedMotion();

  return (
    <div
      className="min-h-screen relative flex flex-col items-center justify-center px-6 sm:px-10 lg:px-20 bg-gradient-to-b from-[#09090b] via-[#0d0d10] to-[#09090b]"
      id="home"
    >
      <div className="v2-ambient-glow absolute top-[20%] right-[10%]" />
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          {...(reduced ? { initial: "show", animate: "show" } : { variants: stagger(0.1, 0.09), initial: "hidden", animate: "show" })}
          className="text-center"
        >
          <motion.p
            {...(reduced ? { initial: "show", animate: "show" } : { variants: fadeUp })}
            className="v2-mono text-[11px] uppercase tracking-[0.18em] mb-6"
            style={{ color: 'var(--v2-accent)' }}
          >
            {profile.name} · {profile.role}
          </motion.p>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.95] mb-6">
            <motion.span {...(reduced ? { initial: "show", animate: "show" } : { variants: fadeUp })}>
              I build{' '}
              <em className="italic" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>
                real-time systems
              </em>
              .
            </motion.span>
          </h1>

          <motion.p
            {...(reduced ? { initial: "show", animate: "show" } : { variants: fadeUp })}
            className="font-sans text-base sm:text-lg leading-relaxed mb-8 max-w-md mx-auto"
            style={{ color: 'var(--v2-muted)' }}
          >
            Interfaces people actually run them from.
          </motion.p>

          <motion.div {...(reduced ? { initial: "show", animate: "show" } : { variants: fadeUp })} className="mb-16">
            <a
              href="#work"
              className="inline-flex items-center gap-2 font-sans text-sm tracking-wide"
              style={{ color: 'var(--v2-accent)' }}
            >
              See the work →
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="v2-scroll-hint flex flex-col items-center gap-2"
          {...(reduced ? { initial: { opacity: 1 }, animate: { opacity: 1 } } : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1.1, duration: 0.6 } })}
        >
          <span className="w-px h-3.5" style={{ backgroundColor: 'var(--v2-line)' }} />
          <ChevronDown className="w-4 h-4" style={{ color: 'var(--v2-accent)' }} />
          <Mono dim className="text-[10px]">scroll</Mono>
        </motion.div>
      </div>
    </div>
  );
};

export { Hero };
