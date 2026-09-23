import React from 'react';
import { ArrowUpRight, Download, Linkedin, Mail, Phone } from 'lucide-react';
import { profile, quickStats, now } from '@/lib/content';
import { Mono, SectionBar } from './primitives';
import { CountUp, Reveal } from './motion';

const chip =
  'inline-flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium leading-none transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]';

/** The primary action — email carried in warm amber so it reads as the ask. */
const chipPrimary = `${chip} border border-[rgba(245,158,11,0.35)] bg-[var(--v2-accent-dim)] text-[var(--v2-accent)] hover:bg-[rgba(245,158,11,0.2)]`;

/** Hairline chips that warm to amber on hover. */
const chipGhost = `${chip} border border-[var(--v2-line)] bg-white/[0.02] text-[var(--v2-text)] hover:border-[rgba(245,158,11,0.5)] hover:bg-[var(--v2-accent-dim)] hover:text-[var(--v2-accent)]`;

export const ContactPanel = () => (
  <>
    <SectionBar title="Contact" id="contact" />

    <Reveal className="px-5 pt-10 pb-9 sm:pt-14 sm:pb-11">
      <h2
        className="font-serif text-[32px] sm:text-[42px] leading-[1.06] tracking-[-0.01em] mb-4 max-w-[16ch]"
        style={{ color: 'var(--v2-text)' }}
      >
        Let's build something <em>real</em> together.
      </h2>
      <p className="text-[13.5px] leading-relaxed mb-7 max-w-[58ch]" style={{ color: 'var(--v2-muted)' }}>
        Full-time roles, contract work, or a second opinion on something you're stuck on — all
        fine. I'll give you a straight answer on whether I'm the right person for it.
      </p>

      <div className="flex flex-wrap gap-2">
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
          Download CV
        </a>
      </div>
    </Reveal>

    {/* The tally — closes the piece on hard numbers instead of a thank-you. */}
    <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--v2-line)]">
      {quickStats.map((stat, i) => (
        <Reveal
          key={stat.label}
          delay={i * 0.05}
          className={`px-5 py-4 ${[
            i > 0 ? 'sm:border-l sm:border-[var(--v2-line-soft)]' : '',
            i % 2 === 1 ? 'border-l border-[var(--v2-line-soft)]' : '',
            i < 2 ? 'border-b border-[var(--v2-line-soft)] sm:border-b-0' : '',
          ].join(' ')}`}
        >
          <p className="font-serif text-[26px] leading-none tabular-nums" style={{ color: 'var(--v2-text)' }}>
            <CountUp value={stat.value} />
          </p>
          <Mono dim className="block mt-2">
            {stat.label}
          </Mono>
        </Reveal>
      ))}
    </div>
  </>
);

export const FooterBar = () => (
  <div
    id="footer"
    className="px-5 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
    style={{ borderTop: '1px solid var(--v2-line)' }}
  >
    <Mono dim>
      © {new Date().getFullYear()} {profile.name}
    </Mono>
    <div className="flex items-center gap-3">
      <Mono dim>{now.updated}</Mono>
      <span className="w-px h-3" style={{ backgroundColor: 'var(--v2-line)' }} />
      <Mono dim className="truncate">
        {profile.location}
      </Mono>
    </div>
  </div>
);