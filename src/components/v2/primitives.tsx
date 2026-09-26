import React from 'react';

/**
 * The page is one narrow column on a dotted field. Everything below composes
 * inside it — no full-bleed sections, no cards floating in space.
 */
export const Column = ({ children }: { children: React.ReactNode }) => (
  <div className="v2-field min-h-screen w-full flex justify-center">
    <div className="v2-column w-full max-w-[720px]">{children}</div>
  </div>
);

/** A labelled strip that opens each section, flush to the column edges. */
export const SectionBar = ({
  title,
  action,
  id,
}: {
  title: string;
  action?: React.ReactNode;
  id?: string;
}) => (
  <div
    id={id}
    className="flex items-baseline justify-between gap-4 px-5 py-3 scroll-mt-16"
    style={{
      borderTop: '1px solid var(--v2-line)',
      borderBottom: '1px solid var(--v2-line)',
    }}
  >
    <h2
      className="font-sans font-semibold text-[15px]"
      style={{ color: 'var(--v2-text)', lineHeight: 1.15 }}
    >
      <span
        className="v2-mono mr-3 text-[13px]"
        style={{ color: 'var(--v2-accent)', fontStyle: 'normal' }}
      >
        {'\u00A7'}
      </span>
      {title}
    </h2>
    {action}
  </div>
);

/** Small monospace metadata. Used for handles, years, categories, counts. */
export const Mono = ({
  children,
  className = '',
  dim,
}: {
  children: React.ReactNode;
  className?: string;
  dim?: boolean;
}) => (
  <span
    className={`v2-mono text-[11px] tracking-[0.02em] ${className}`}
    style={{ color: dim ? 'var(--v2-dim)' : 'var(--v2-muted)' }}
  >
    {children}
  </span>
);

type TagTone = 'accent' | 'neutral' | 'warn' | 'info';

const TAG_TONES: Record<TagTone, { bg: string; fg: string; border: string }> = {
  accent: {
    bg: 'var(--v2-accent-dim)',
    fg: 'var(--v2-accent)',
    border: 'rgba(245, 158, 11, 0.35)',
  },
  info: {
    bg: 'rgba(96, 165, 250, 0.08)',
    fg: '#60A5FA',
    border: 'rgba(96, 165, 250, 0.28)',
  },
  warn: {
    bg: 'rgba(251, 191, 36, 0.08)',
    fg: '#FBBF24',
    border: 'rgba(251, 191, 36, 0.3)',
  },
  neutral: {
    bg: 'transparent',
    fg: 'var(--v2-muted)',
    border: 'var(--v2-line)',
  },
};

export const Tag = ({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: TagTone }) => {
  const { bg, fg, border } = TAG_TONES[tone];
  return (
    <span
      className="v2-mono inline-flex items-center border text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5 leading-none shrink-0"
      style={{ backgroundColor: bg, color: fg, borderColor: border }}
    >
      {children}
    </span>
  );
};

/** A dense list row — the main unit of this layout. */
export const Row = ({
  children,
  onClick,
  href,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}) => {
  const className =
    'w-full text-left px-5 py-3 transition-colors hover:bg-white/[0.025] focus:outline-none focus-visible:bg-white/[0.04] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]';

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`block ${className}`}>
        {children}
      </a>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {children}
      </button>
    );
  }
  return <div className={className}>{children}</div>;
};

/** Body copy inside the column. */
export const Prose = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--v2-muted)' }}>
    {children}
  </p>
);
