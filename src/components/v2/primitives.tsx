import React from 'react';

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
