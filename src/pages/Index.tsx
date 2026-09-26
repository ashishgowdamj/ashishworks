import React, { useState, useCallback } from 'react';
import { Nav } from '@/components/v2/Nav';
import { Hero } from '@/components/v2/Masthead';
import WorkShowcase from '@/components/v2/WorkShowcase';
import {
  AboutPanel,
  StackStrip,
  ProcessTimeline,
  FaqPanel,
  EducationPanel,
} from '@/components/v2/Panels';
import { ContactPanel, FooterBar } from '@/components/v2/Closing';

const sectionClass = 'py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto';

const sectionIds = ['home', 'work', 'about', 'stack', 'process', 'faq', 'edu', 'contact'];

const Index = () => {
  const [sectionElements, setSectionElements] = useState<Record<string, HTMLDivElement | null>>({});

  const registerSection = useCallback((id: string, el: HTMLDivElement | null) => {
    setSectionElements((prev) => {
      if (prev[id] === el) return prev;
      return { ...prev, [id]: el };
    });
  }, []);

  return (
    <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
      <Nav registerSection={registerSection} />
      {sectionIds.map((id) => {
        const sectionClassApplied = id === 'contact'
          ? `${sectionClass} scroll-mt-20`
          : sectionClass;
        return (
          <section
            key={id}
            id={id}
            ref={(el) => registerSection(id, el)}
            className={sectionClassApplied}
          >
            {id === 'home' && <Hero />}
            {id === 'work' && <WorkShowcase />}
            {id === 'about' && <AboutPanel />}
            {id === 'stack' && <StackStrip />}
            {id === 'process' && <ProcessTimeline />}
            {id === 'faq' && <FaqPanel />}
            {id === 'edu' && <EducationPanel />}
            {id === 'contact' && <ContactPanel />}
          </section>
        );
      })}
      <FooterBar />
    </div>
  );
};

export default Index;
