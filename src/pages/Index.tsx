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

const Index = () => (
  <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
    <Nav />
    {sectionIds.map((id) => (
      <section key={id} id={id} className={sectionClass}>
        {id === 'home' && <Hero />}
        {id === 'work' && <WorkShowcase />}
        {id === 'about' && <AboutPanel />}
        {id === 'stack' && <StackStrip />}
        {id === 'process' && <ProcessTimeline />}
        {id === 'faq' && <FaqPanel />}
        {id === 'edu' && <EducationPanel />}
        {id === 'contact' && <ContactPanel />}
      </section>
    ))}
    <FooterBar />
  </div>
);

export default Index;
