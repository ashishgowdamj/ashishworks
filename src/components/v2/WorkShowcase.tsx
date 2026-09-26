import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '@/lib/projects';
import { Tag } from './primitives';
import { Reveal } from './motion';

const DOT: Record<Project['status'], string> = {
  live: 'bg-[var(--v2-accent)]',
  internal: 'bg-[var(--v2-muted)]',
  personal: 'bg-[var(--v2-dim)]',
};

const IssueRow = ({ project, index }: { project: Project; index: number }) => {
  const link = Boolean(project.link);
  const className = [
    'group flex items-center gap-4 py-3 border-b border-[var(--v2-line-soft)] rounded outline-none',
    link ? 'hover:bg-white/[0.02] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]' : '',
    index % 2 === 1 ? 'bg-white/[0.015]' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const body = (
    <>
      <span className={`w-2 h-2 rounded-full shrink-0 ${DOT[project.status]}`} />
      <span className="sr-only">{project.status}</span>
      <span
        className="font-sans font-semibold text-sm flex-1 min-w-0 truncate"
        style={{ color: 'var(--v2-text)' }}
      >
        {project.title}
      </span>
      <span
        className="v2-mono text-[10px] hidden sm:block shrink-0"
        style={{ color: 'var(--v2-dim)' }}
      >
        {project.domain}
      </span>
      <span className="v2-mono text-[10px] shrink-0" style={{ color: 'var(--v2-dim)' }}>
        {project.year}
      </span>
      {project.tech.length > 0 && (
        <span className="hidden lg:flex items-center gap-1.5">
          {project.tech.slice(0, 2).map((t) => (
            <Tag key={t} tone="neutral">
              {t}
            </Tag>
          ))}
        </span>
      )}
      {link ? (
        <ArrowUpRight
          aria-hidden
          className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: 'var(--v2-accent)' }}
        />
      ) : (
        <span aria-hidden className="w-4 h-4 shrink-0" />
      )}
    </>
  );

  if (link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
};

const WorkShowcase = () => (
  <div>
    <div className="flex items-baseline justify-between gap-4 mb-4">
      <h2 className="font-sans font-extrabold text-2xl" style={{ color: 'var(--v2-text)' }}>
        Work
      </h2>
      <span className="v2-mono text-xs" style={{ color: 'var(--v2-dim)' }}>
        {projects.length} projects
      </span>
    </div>

    <div className="border-t border-[var(--v2-line)]">
      {projects.map((project, i) => (
        <Reveal key={project.title} delay={Math.min(i * 0.03, 0.3)}>
          <IssueRow project={project} index={i} />
        </Reveal>
      ))}
    </div>
  </div>
);

export default WorkShowcase;
