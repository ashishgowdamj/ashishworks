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

const sectionClass = 'py-16 sm:py-20 px-6 sm:px-10 lg:px-14 max-w-4xl';

// Order must match the rail: 01 work, 02 stack, 03 about, 04 contact
const sectionIds = [
  'home',
  'work',
  'stack',
  'about',
  'process',
  'faq',
  'edu',
  'contact',
] as const;

const Index = () => (
  <div className="v2-root" style={{ background: 'var(--v2-ink)' }}>
    <Nav />
    <div className="lg:ml-56">
      {sectionIds.map((id) => (
        <section key={id} id={id} className={sectionClass}>
          {id === 'home' && <Hero />}
          {id === 'work' && <WorkShowcase />}
          {id === 'stack' && <StackStrip />}
          {id === 'about' && <AboutPanel />}
          {id === 'process' && <ProcessTimeline />}
          {id === 'faq' && <FaqPanel />}
          {id === 'edu' && <EducationPanel />}
          {id === 'contact' && <ContactPanel />}
        </section>
      ))}
      <div className="lg:ml-0 px-6 sm:px-10 lg:px-14 max-w-4xl">
        <FooterBar />
      </div>
    </div>
  </div>
);

export default Index;
