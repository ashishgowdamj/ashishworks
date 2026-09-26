import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import { Mono, SectionBar, Tag } from './primitives';
import { CountUp, EASE, Reveal, useReducedMotion } from './motion';
import { motion } from 'framer-motion';

const featured = projects.find((p) => p.title === 'FleetTrack')!;
const others = projects.filter((p) => p.title !== 'FleetTrack');

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const hasImage = project.image;
  const reduced = useReducedMotion();

  return (
    <Reveal className="border border-[var(--v2-line)] rounded-xl p-6 hover:bg-white/[0.02] transition-colors">
      <motion.div
        initial={reduced ? { x: 0, opacity: 1 } : { x: index % 2 === 0 ? 40 : -40 }}
        whileInView={{ x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: EASE, delay: index * 0.05 }}
      >
        {hasImage ? (
          <div className="rounded-xl overflow-hidden border border-[var(--v2-line)] mb-4">
            <img src={project.image} alt={project.title} className="w-full h-auto block" loading="lazy" />
          </div>
        ) : (
          <div className="rounded-xl overflow-hidden border border-[var(--v2-line)] mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--v2-panel)', minHeight: 160 }}>
            <Mono dim>{project.domain}</Mono>
          </div>
        )}
        <h3 className="font-sans font-semibold text-xl sm:text-2xl mt-1">{project.title}</h3>
        <Mono dim className="block mt-1">{project.domain}</Mono>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tech.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-accent)' }}>
            Explore <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </motion.div>
    </Reveal>
  );
};

const WorkShowcase = () => (
  <>
    <SectionBar title="Work" />

    <section className="relative min-h-[80vh] flex items-center">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 w-full grid lg:grid-cols-2 gap-10 items-center">
        <div className="rounded-xl overflow-hidden border border-[var(--v2-line)]">
          <img src="/work/fleettrack-login.png" alt="FleetTrack" className="w-full h-auto" />
        </div>
        <div>
          <Mono dim>REAL-TIME · 2025</Mono>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl mt-3">FleetTrack</h2>
          <p className="text-[var(--v2-muted)] mt-3">Real-time tracking console for a live vehicle fleet.</p>
          <div className="flex gap-8 mt-4">
            <span className="font-sans font-extrabold text-2xl" style={{ color: 'var(--v2-accent)' }}><CountUp value="2,000+" /> vehicles</span>
            <span className="font-sans font-extrabold text-2xl" style={{ color: 'var(--v2-accent)' }}><CountUp value="<200ms" /> latency</span>
          </div>
          <a href={featured.link || '#'} className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]" style={{ color: 'var(--v2-accent)' }}>
            Explore <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>

    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {others.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  </>
);

export default WorkShowcase;
