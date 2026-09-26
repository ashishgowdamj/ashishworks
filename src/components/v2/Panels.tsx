import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  stack,
  process,
  faqs,
  education,
  courses,
} from '@/lib/content';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mono } from './primitives';
import { EASE, Reveal } from './motion';

export const AboutPanel = () => (
  <section id="about" className="min-h-[60vh] flex items-center">
    <div className="max-w-3xl mx-auto px-6 text-center">
      <p className="font-serif text-2xl sm:text-4xl" style={{ color: 'var(--v2-text)' }}>
        Shipping real-time systems for teams that need them.
      </p>
      <p className="text-[var(--v2-muted)] mt-4">
        Currently at Dhanvith Ventures, building products that live behind a login — and running Vortex Lane on the side.
      </p>
    </div>
  </section>
);

export const StackStrip = () => (
  <section id="stack" className="border-t border-b border-[var(--v2-line)] py-8">
    <div className="max-w-6xl mx-auto px-6 flex flex-wrap overflow-x-auto sm:overflow-visible items-center justify-center gap-x-12 gap-y-4">
      {stack.flatMap((group) => group.items).map((item) => (
        <div key={item.name} className="text-center">
          <p className="v2-mono text-sm font-medium" style={{ color: 'var(--v2-text)' }}>
            {item.name}
          </p>
          <p className="v2-mono text-[10px] mt-1" style={{ color: 'var(--v2-dim)' }}>
            {item.detail.slice(0, 20)}...
          </p>
        </div>
      ))}
    </div>
  </section>
);

export const ProcessTimeline = () => {
  return (
    <section id="process" className="relative">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--v2-line)]" />
      {process.map((step, i) => {
        const isLeft = i % 2 === 0;
        const code = `stage:${step.title.split(' ')[0].toLowerCase()}`;
        return (
          <Reveal key={step.step} delay={i * 0.05}>
            <div
              className={`relative flex items-center gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <div className="w-1/2 pr-8 text-right">
                <span
                  className="font-serif text-4xl"
                  style={{ color: 'var(--v2-accent)' }}
                >
                  {step.step}
                </span>
                <p className="v2-mono text-[10px] mt-1">{code}</p>
                <h3 className="font-serif text-xl mt-2">{step.title}</h3>
                <p className="text-[var(--v2-muted)] mt-2">{step.detail}</p>
              </div>
              <div className="w-1/2" />
              <div
                className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                style={{ backgroundColor: 'var(--v2-accent)' }}
              />
            </div>
          </Reveal>
        );
      })}
    </section>
  );
};

export const FaqPanel = () => {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();
  return (
    <section id="faq">
      <div className="border-t border-[var(--v2-line)]">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-baseline justify-between">
          <h2 className="font-serif-editorial text-[18px]" style={{ color: 'var(--v2-text)', lineHeight: 1.15 }}>
            <span className="v2-mono mr-3 text-[13px]" style={{ color: 'var(--v2-accent)', fontStyle: 'normal' }}>
              {'\u00A7'}
            </span>
            SYS FAQ
          </h2>
        </div>
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.q} delay={i * 0.05}>
              <div style={{ borderBottom: '1px solid var(--v2-line)' }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-3 px-6 py-3 text-left transition-colors hover:bg-white/[0.025] focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]"
                >
                  <Plus
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    style={{ color: isOpen ? 'var(--v2-accent)' : 'var(--v2-dim)' }}
                  />
                  <span
                    className="v2-mono text-[13px]"
                    style={{ color: isOpen ? 'var(--v2-text)' : 'var(--v2-muted)' }}
                  >
                    {faq.q}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="font-serif text-[15px] px-6 pb-4 pl-[2.9rem] leading-relaxed" style={{ color: 'var(--v2-muted)' }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export const EducationPanel = () => (
  <section id="edu">
    <Reveal delay={0.2}>
      <div className="border-t border-[var(--v2-line)]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
            <Mono dim>EDU</Mono>
            <span className="w-px h-3" style={{ backgroundColor: 'var(--v2-line)' }} />
            <span className="v2-mono text-[13px]" style={{ color: 'var(--v2-text)' }}>BCA</span>
            <span className="w-px h-3" style={{ backgroundColor: 'var(--v2-line)' }} />
            <span className="v2-mono text-[13px]" style={{ color: 'var(--v2-text)' }}>RNS First Grade College</span>
            <span className="w-px h-3" style={{ backgroundColor: 'var(--v2-line)' }} />
            <Mono dim>CGPA 8.35</Mono>
          </div>
          <div className="flex flex-wrap gap-2">
            {courses.map((course) => (
              <span key={course.name} className="v2-mono text-[10px] px-2 py-1 border border-[var(--v2-line)]" style={{ color: 'var(--v2-muted)' }}>
                {course.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);
