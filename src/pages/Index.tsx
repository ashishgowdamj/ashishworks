import React from 'react';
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

const Index = () => (
  <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
    <Nav />
    <section id="home"><Hero /></section>
    <section id="work" className="scroll-mt-20"><WorkShowcase /></section>
    <AboutPanel />
    <StackStrip />
    <ProcessTimeline />
    <FaqPanel />
    <EducationPanel />
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto"><ContactPanel /></section>
    <FooterBar />
  </div>
);

export default Index;
