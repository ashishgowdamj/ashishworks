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

const sectionClass = 'py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto';

const Index = () => (
  <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
    <Nav />
    <section id="home"><Hero /></section>
    <section id="work" className={sectionClass}><WorkShowcase /></section>
    <section id="about" className={sectionClass}><AboutPanel /></section>
    <section id="stack" className={sectionClass}><StackStrip /></section>
    <section id="process" className={sectionClass}><ProcessTimeline /></section>
    <section id="faq" className={sectionClass}><FaqPanel /></section>
    <section id="edu" className={sectionClass}><EducationPanel /></section>
    <section id="contact" className={`${sectionClass} scroll-mt-20`}><ContactPanel /></section>
    <FooterBar />
  </div>
);

export default Index;
