import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp, stagger } from './motion';
import { profile } from '@/lib/content';

const Hero = () => {
  const reduced = useReducedMotion();

  return (
    <div className="py-20 sm:py-24">
      <motion.div
        className="flex flex-col items-start"
        variants={stagger(0.1, 0.09)}
        initial={reduced ? false : 'hidden'}
        animate={reduced ? undefined : 'show'}
      >
        <motion.p
          className="v2-mono text-[11px] uppercase tracking-[0.18em] mb-6"
          style={{ color: 'var(--v2-accent)' }}
          variants={fadeUp}
        >
          {profile.name} · {profile.role}
        </motion.p>

        <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] mb-6">
          <motion.span variants={fadeUp}>
            I build <span style={{ color: 'var(--v2-accent)' }}>real-time systems</span>.
          </motion.span>
        </h1>

        <motion.p
          className="font-normal text-base sm:text-lg max-w-xl mb-8"
          style={{ color: 'var(--v2-muted)' }}
          variants={fadeUp}
        >
          Interfaces people actually run them from.
        </motion.p>

        <motion.div variants={fadeUp}>
          <a
            href="#work"
            className="group inline-flex items-center gap-1.5 text-sm font-medium outline-none rounded focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            style={{ color: 'var(--v2-accent)' }}
          >
            Explore <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export { Hero };
