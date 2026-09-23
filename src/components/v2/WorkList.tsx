import React, { useState } from 'react';
import { ArrowUpRight, ChevronRight, Folder } from 'lucide-react';
import { projects, type Project, type ProjectStatus } from '@/lib/projects';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mono, SectionBar, Tag } from './primitives';
import { CountUp, EASE, Reveal } from './motion';

const STATUS_TAG: Record<ProjectStatus, { label: string; tone: 'accent' | 'info' | 'neutral' }> = {
  live: { label: 'live', tone: 'accent' },
  internal: { label: 'internal', tone: 'info' },
  personal: { label: 'personal', tone: 'neutral' },
};

/** Metric callout — monospace value over a muted label, publication style. */
const Metric = ({ value, label }: { value: string; label: string }) => (
  <div className="min-w-0">
    <p
      className="v2-mono text-[17px] leading-none tracking-[-0.01em]"
      style={{ color: 'var(--v2-text)' }}
    >
      <CountUp value={value} />
    </p>
    <Mono className="block mt-1.5">{label}</Mono>
  </div>
);

/** A single annotated note — mono annotation, hairline frame, quiet prose. */
const Note = ({
  annotation,
  tone,
  children,
}: {
  annotation: string;
  tone: 'muted' | 'text';
  children: string;
}) => (
  <div
    className="rounded-sm p-3.5"
    style={{
      border: '1px solid var(--v2-line-soft)',
      backgroundColor: 'rgba(255,255,255,0.012)',
    }}
  >
    <Mono dim className="block mb-2">
      {annotation}
    </Mono>
    <p
      className="text-[13px] leading-relaxed"
      style={{ color: tone === 'text' ? 'var(--v2-text)' : 'var(--v2-muted)' }}
    >
      {children}
    </p>
  </div>
);

/** Expanded detail: the full case study, revealed only when asked for. */
const Detail = ({ project }: { project: Project }) => (
  <div className="px-5 pt-2 pb-6" style={{ backgroundColor: 'rgba(255,255,255,0.015)' }}>
    {project.tagline && (
      <p
        className="font-serif-editorial italic text-[15.5px] leading-snug mb-4 max-w-[52ch]"
        style={{ color: 'var(--v2-muted)' }}
      >
        {project.tagline}
      </p>
    )}

    {project.image && (
      <div
        className="border border-[var(--v2-line)] rounded-sm overflow-hidden mb-4"
        style={{ backgroundColor: 'var(--v2-ink)' }}
      >
        <img
          src={project.image}
          alt={`${project.title} interface`}
          loading="lazy"
          className="w-full h-auto block"
        />
      </div>
    )}

    {project.metrics && (
      <div
        className="flex flex-wrap gap-x-7 gap-y-4 mb-4 py-3.5"
        style={{ borderTop: '1px solid var(--v2-line-soft)', borderBottom: '1px solid var(--v2-line-soft)' }}
      >
        {project.metrics.map((m) => (
          <Metric key={m.label} value={m.value} label={m.label} />
        ))}
      </div>
    )}

    <div className="grid gap-3 sm:grid-cols-2 mb-1">
      <Note annotation="// the problem" tone="muted">
        {project.problem}
      </Note>
      <Note annotation="// what I built" tone="text">
        {project.contribution}
      </Note>
    </div>

    <div
      className="mt-4 pt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3"
      style={{ borderTop: '1px solid var(--v2-line-soft)' }}
    >
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 v2-mono text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
          style={{ color: 'var(--v2-accent)' }}
        >
          visit site
          <ArrowUpRight className="w-3 h-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  </div>
);

const WorkRow = ({ project }: { project: Project }) => {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const status = STATUS_TAG[project.status];

  return (
    <div className="border-b border-[var(--v2-line-soft)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-white/[0.02] focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]"
      >
        <ChevronRight
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${open ? 'rotate-90' : ''}`}
          style={{ color: open ? 'var(--v2-accent)' : 'var(--v2-dim)' }}
        />
        <span className="flex items-baseline gap-2.5 min-w-0 flex-1">
          <span
            className="font-serif-editorial text-[15.5px] leading-none shrink-0"
            style={{ color: 'var(--v2-text)' }}
          >
            {project.title}
          </span>
          <span
            className="text-[12.5px] truncate min-w-0 hidden xs:inline"
            style={{ color: 'var(--v2-muted)' }}
          >
            {project.short}
          </span>
        </span>
        <span className="flex items-center gap-2.5 shrink-0">
          <Tag tone={status.tone}>{status.label}</Tag>
          <Mono dim className="hidden sm:inline">
            {project.year} · {project.domain}
          </Mono>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <Detail project={project} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WorkList = () => {
  const years = Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b.localeCompare(a));

  return (
    <>
      <SectionBar
        title="Work"
        id="portfolio"
        action={<Mono dim>{projects.length} projects</Mono>}
      />

      {years.map((year) => {
        const inYear = projects.filter((p) => p.year === year);

        return (
          <div key={year}>
            <div
              className="flex items-center gap-2.5 px-5 py-2 border-b border-[var(--v2-line-soft)]"
              style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
            >
              <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--v2-accent)' }} />
              <Mono>{year}</Mono>
              <span className="h-px flex-1" style={{ backgroundColor: 'var(--v2-line-soft)' }} />
              <Mono dim>
                {inYear.length} {inYear.length === 1 ? 'project' : 'projects'}
              </Mono>
            </div>

            {inYear.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.04}>
                <WorkRow project={project} />
              </Reveal>
            ))}
          </div>
        );
      })}
    </>
  );
};

export default WorkList;
