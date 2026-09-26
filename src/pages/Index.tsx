import React from 'react';
import { Nav } from '@/components/v2/Nav';
import { Hero } from '@/components/v2/Masthead';
import WorkShowcase from '@/components/v2/WorkShowcase';
import {
  NowPanel,
  ExperiencePanel,
  StackPanel,
  ProcessPanel,
  ServicesPanel,
  FaqPanel,
  EducationPanel,
} from '@/components/v2/Panels';
import { ContactPanel, FooterBar } from '@/components/v2/Closing';

const Index = () => (
  <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
    <Nav />
    <section id="home"><Hero /></section>
    <WorkShowcase />
    <NowPanel />
    <ExperiencePanel />
    <StackPanel />
    <ProcessPanel />
    <ServicesPanel />
    <FaqPanel />
    <EducationPanel />
    <ContactPanel />
    <FooterBar />
  </div>
);

export default Index;