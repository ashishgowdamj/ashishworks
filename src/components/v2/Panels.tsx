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
  <div>
    <p
      className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight"
      style={{ color: 'var(--v2-text)' }}
    >
      Shipping real-time systems for teams that need them.
    </p>
    <p className="font-normal text-base mt-4 max-w-xl" style={{ color: 'var(--v2-muted)' }}>
      Currently at Dhanvith Ventures, building products that live behind a login — and running Vortex Lane on the side.
    </p>
  </div>
);

export const StackStrip = () => (
  <div className="border-t border-b border-[var(--v2-line)] py-8">
    <div className="flex flex-wrap items-start justify-start gap-x-10 gap-y-4">
      {stack.flatMap((group) => group.items).map((item) => (
        <div key={item.name}>
          <p className="v2-mono text-sm font-medium" style={{ color: 'var(--v2-text)' }}>
            {item.name}
          </p>
          <p className="v2-mono text-[10px] mt-1" style={{ color: 'var(--v2-dim)' }}>
            {item.detail.slice(0, 20)}...
          </p>
        </div>
      ))}
    </div>
  </div>
);

export const ProcessTimeline = () => {
  return (
    <div>
      {process.map((step, i) => {
        const code = `stage:${step.title.split(' ')[0].toLowerCase()}`;
        const isLast = i === process.length - 1;
        return (
          <Reveal key={step.step} delay={i * 0.05}>
            <div className={`relative flex items-start gap-6 ${isLast ? '' : 'pb-8'}`}>
              {!isLast && (
                <div className="absolute left-[7px] top-[15px] bottom-0 w-px bg-[var(--v2-line)]" />
              )}
              <div
                className="absolute left-0 top-0 w-[15px] h-[15px] rounded-full border-2"
                style={{ borderColor: 'var(--v2-accent)', background: 'var(--v2-ink)' }}
              />
              <div className="pl-8">
                <span
                  className="font-sans font-extrabold text-2xl"
                  style={{ color: 'var(--v2-accent)' }}
                >
                  {step.step}
                </span>
                <p className="v2-mono text-[10px] mt-1">{code}</p>
                <h3 className="font-sans font-semibold text-lg mt-1" style={{ color: 'var(--v2-text)' }}>
                  {step.title}
                </h3>
                <p className="text-[var(--v2-muted)] mt-1 text-sm max-w-xl">{step.detail}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};

export const FaqPanel = () => {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();
  return (
    <div>
      <div className="border-t border-[var(--v2-line)]">
        <div className="py-3 flex items-baseline justify-between">
          <h2 className="font-sans font-semibold text-[15px]" style={{ color: 'var(--v2-text)', lineHeight: 1.15 }}>
            <span className="v2-mono mr-3 text-[13px]" style={{ color: 'var(--v2-accent)' }}>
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
                  className="w-full flex items-center gap-3 py-3 text-left transition-colors hover:bg-white/[0.025] focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]"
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
                      <p className="font-normal text-[14px] pb-4 pl-[1.65rem] leading-relaxed" style={{ color: 'var(--v2-muted)' }}>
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
    </div>
  );
};

export const EducationPanel = () => (
  <div>
    <Reveal delay={0.2}>
      <div className="border-t border-[var(--v2-line)]">
        <div className="py-6">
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
  </div>
);
