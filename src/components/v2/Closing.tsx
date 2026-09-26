import React from 'react';
import { ArrowUpRight, Download, Linkedin, Mail, Phone } from 'lucide-react';
import { profile, quickStats } from '@/lib/content';
import { Mono } from './primitives';
import { CountUp, Reveal } from './motion';

const chip =
  'inline-flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium leading-none transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]';

const chipPrimary = `${chip} border border-[rgba(245,158,11,0.35)] bg-[var(--v2-accent-dim)] text-[var(--v2-accent)] hover:bg-[rgba(245,158,11,0.2)]`;

const chipGhost = `${chip} border border-[var(--v2-line)] bg-white/[0.02] text-[var(--v2-text)] hover:border-[rgba(245,158,11,0.5)] hover:bg-[var(--v2-accent-dim)] hover:text-[var(--v2-accent)]`;

export const ContactPanel = () => (
  <div className="flex flex-col items-center text-center py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto">
    <Reveal>
      <h2 className="font-sans font-extrabold text-3xl sm:text-5xl leading-tight tracking-[-0.01em] mb-6">
        Open a channel
      </h2>
      <p className="font-sans text-[13.5px] leading-relaxed mb-8 max-w-[52ch] mx-auto" style={{ color: 'var(--v2-muted)' }}>
        Full-time roles, contract work, or a second opinion on something you're stuck on — all fine. I'll give you a straight answer on whether I'm the right person for it.
      </p>
    </Reveal>

    <div className="flex flex-wrap gap-2 justify-center mb-12">
      <a href={`mailto:${profile.email}`} className={chipPrimary}>
        <Mail className="w-3.5 h-3.5" />
        {profile.email}
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={chipGhost}>
        <Linkedin className="w-3.5 h-3.5" />
        LinkedIn
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
      <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className={chipGhost}>
        <Phone className="w-3.5 h-3.5" />
        Call
      </a>
      <a href={profile.resumePath} download="Ashish_Gowda_MJ_Resume.pdf" className={chipGhost}>
        <Download className="w-3.5 h-3.5" />
        CV
      </a>
    </div>

    <div className="w-full max-w-3xl">
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--v2-line)]">
        {quickStats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.05}
            className={`px-5 py-4 ${[
              i % 2 === 1 ? 'border-l border-[var(--v2-line)]' : '',
              i < 2 ? 'border-b border-[var(--v2-line)]' : '',
            ].join(' ')}`}
          >
            <p className="font-sans font-extrabold text-[26px] leading-none tabular-nums">
              <CountUp value={stat.value} />
            </p>
            <Mono dim className="block mt-2">
              {stat.label}
            </Mono>
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

export const FooterBar = () => (
  <div className="py-6 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--v2-line)]">
    <Mono dim>
      © {new Date().getFullYear()} {profile.name}
    </Mono>
    <Mono dim>
      session · Bengaluru · est 2022 · sign-off sep 2026
    </Mono>
  </div>
);
