import React, { useState } from 'react';
import { Plus, GraduationCap } from 'lucide-react';
import {
  experience,
  stack,
  process,
  services,
  faqs,
  education,
  courses,
  now,
} from '@/lib/content';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mono, SectionBar, Tag } from './primitives';
import { EASE, Reveal } from './motion';

const rowBorder = { borderBottom: '1px solid var(--v2-line-soft)' };
const bandStyle = { ...rowBorder, backgroundColor: 'rgba(255,255,255,0.015)' };

/** Item title in the editorial serif — one voice for every heading in a row. */
const titleCls = 'font-serif-editorial text-[15.5px] leading-none';
const bodyCls = 'text-[13px] leading-relaxed';

export const NowPanel = () => (
  <>
    <SectionBar title="Now" id="now" action={<Mono dim>{now.updated}</Mono>} />
    {now.items.map((item, i) => (
      <Reveal key={item.title} delay={i * 0.05}>
        <div className="px-5 py-4 flex items-start gap-3" style={rowBorder}>
          <span
            className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--v2-accent)' }}
          />
          <div className="min-w-0">
            <p className={`${titleCls} text-[16px] mb-2`} style={{ color: 'var(--v2-text)' }}>
              {item.title}
            </p>
            <p className={`${bodyCls} max-w-[58ch]`} style={{ color: 'var(--v2-muted)' }}>
              {item.detail}
            </p>
          </div>
        </div>
      </Reveal>
    ))}
  </>
);

export const ExperiencePanel = () => (
  <>
    <SectionBar title="Experience" id="about" />
    {experience.map((role, i) => (
      <Reveal key={`${role.company}-${role.title}`} delay={i * 0.06}>
        <div className="px-5 py-4 transition-colors hover:bg-white/[0.02]" style={rowBorder}>
          <div className="flex items-baseline justify-between gap-3 mb-1.5">
            <span className="text-[14.5px] font-bold tracking-tight" style={{ color: 'var(--v2-text)' }}>
              {role.company}
            </span>
            <Mono dim className="shrink-0">
              {role.period}
            </Mono>
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[13px]" style={{ color: 'var(--v2-text)' }}>
              {role.title}
            </span>
            <Tag>{role.type}</Tag>
          </div>
          <p className={`${bodyCls} max-w-[62ch]`} style={{ color: 'var(--v2-muted)' }}>
            {role.detail}
          </p>
        </div>
      </Reveal>
    ))}
  </>
);

export const StackPanel = () => (
  <>
    <SectionBar title="Stack" id="stack" action={<Mono dim>what I reach for</Mono>} />
    {stack.map((group) => (
      <div key={group.title}>
        <div className="flex items-baseline justify-between gap-3 px-5 py-3" style={bandStyle}>
          <span className={`${titleCls} text-[15px]`} style={{ color: 'var(--v2-text)' }}>
            {group.title}
          </span>
          <Mono dim className="shrink-0 text-right">
            {group.note}
          </Mono>
        </div>
        <div className="grid sm:grid-cols-2">
          {group.items.map((item, i) => (
            <div
              key={item.name}
              className={`px-5 py-3 border-b border-[var(--v2-line-soft)] ${
                i % 2 === 0 ? 'sm:border-r sm:border-[var(--v2-line-soft)]' : ''
              }`}
            >
              <p
                className="v2-mono text-[12px] tracking-[0.02em] mb-1"
                style={{ color: 'var(--v2-text)' }}
              >
                {item.name}
              </p>
              <p className={`${bodyCls} text-[12.5px]`} style={{ color: 'var(--v2-muted)' }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </>
);

export const ProcessPanel = () => (
  <>
    <SectionBar title="How I work" id="process" />
    {process.map((item, i) => (
      <Reveal key={item.step} delay={i * 0.05}>
        <div className="px-5 py-4 flex items-start gap-4" style={rowBorder}>
          <span
            className="font-serif-editorial text-[26px] leading-none shrink-0 tabular-nums"
            style={{ color: 'var(--v2-accent)' }}
          >
            {item.step}
          </span>
          <div className="min-w-0">
            <p className={`${titleCls} mb-1.5`} style={{ color: 'var(--v2-text)' }}>
              {item.title}
            </p>
            <p className={bodyCls} style={{ color: 'var(--v2-muted)' }}>
              {item.detail}
            </p>
          </div>
        </div>
      </Reveal>
    ))}
  </>
);

export const ServicesPanel = () => (
  <>
    <SectionBar title="Services" id="services" action={<Mono dim>hire or contract</Mono>} />
    <div className="px-5 py-4">
      <div className="grid sm:grid-cols-2 gap-2.5">
        {services.map((service, i) => (
          <Reveal
            key={service.title}
            delay={i * 0.05}
            className="h-full px-4 py-3.5 rounded-sm border border-[var(--v2-line-soft)] bg-white/[0.015] transition-colors hover:bg-white/[0.03]"
          >
            <p className={`${titleCls} mb-2`} style={{ color: 'var(--v2-text)' }}>
              {service.title}
              <span style={{ color: 'var(--v2-accent)' }}> —</span>
            </p>
            <p className="text-[12.5px] leading-relaxed" style={{ color: 'var(--v2-muted)' }}>
              {service.detail}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </>
);

export const FaqPanel = () => {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();
  return (
    <>
      <SectionBar title="Questions" id="faq" />
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.q} style={rowBorder}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-white/[0.025] focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]"
            >
              <Plus
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                style={{ color: isOpen ? 'var(--v2-accent)' : 'var(--v2-dim)' }}
              />
              <span
                className={`${titleCls} text-[15px]`}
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
                  <p
                    className={`${bodyCls} max-w-[64ch] px-5 pb-4 pl-[2.9rem]`}
                    style={{ color: 'var(--v2-muted)' }}
                  >
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
};

export const EducationPanel = () => (
  <>
    <SectionBar title="Education" id="education" />
    <div className="px-5 py-4" style={rowBorder}>
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <span className="text-[14.5px] font-bold tracking-tight" style={{ color: 'var(--v2-text)' }}>
          {education.degree}
        </span>
        <Mono dim className="shrink-0">
          {education.period}
        </Mono>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--v2-dim)' }} />
        <span className="text-[13px]" style={{ color: 'var(--v2-muted)' }}>
          {education.institution}
        </span>
        <Tag tone="accent">{education.score}</Tag>
      </div>
    </div>

    <div className="px-5 py-2" style={bandStyle}>
      <Mono>courses</Mono>
    </div>
    {courses.map((course) => (
      <div
        key={course.name}
        className="px-5 py-2.5 flex items-baseline justify-between gap-3 transition-colors hover:bg-white/[0.02]"
        style={rowBorder}
      >
        <span className="text-[13px]" style={{ color: 'var(--v2-text)' }}>
          {course.name}
        </span>
        <Mono dim className="shrink-0 truncate">
          {course.issuer}
        </Mono>
      </div>
    ))}
  </>
);
