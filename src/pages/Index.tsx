import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Globe, Mail } from "lucide-react";
import { SpotlightLayout } from "@/components/SpotlightLayout";
import { experience, profile } from "@/lib/content";
import { projects } from "@/lib/projects";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
] as const;

const ExternalArrowIcon = () => (
  <ArrowUpRight
    className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
    aria-hidden="true"
  />
);

const StickySectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
      {title}
    </h2>
  </div>
);

const TechPills: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
    {items.map((tech) => (
      <li key={tech} className="mr-1.5 mt-2">
        <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
          {tech}
        </div>
      </li>
    ))}
  </ul>
);

const Index: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("about");
  const featuredProjects = projects.filter((p) => p.featured);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <SpotlightLayout>
      <a
        href="#content"
        className="absolute left-0 top-0 block -translate-x-full rounded bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-bold uppercase tracking-widest text-white focus-visible:translate-x-0"
      >
        Skip to Content
      </a>

      <div className="lg:flex lg:justify-between lg:gap-4">
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
              <a href="/">{profile.name}</a>
            </h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
              {profile.role}
            </h2>
            <p className="mt-4 max-w-xs leading-normal">
              I build real-time dashboards, mobile apps, and accessible web experiences.
            </p>

            <nav className="nav hidden lg:block" aria-label="In-page jump links">
              <ul className="mt-16 w-max">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        className={`group flex items-center py-3 ${isActive ? "active" : ""}`}
                        href={`#${item.id}`}
                        onClick={() => setActiveSection(item.id)}
                      >
                        <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none" />
                        <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
            <li className="mr-5 shrink-0 text-xs">
              <a
                className="block hover:text-slate-200"
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub (opens in a new tab)"
                title="GitHub"
              >
                <span className="sr-only">GitHub</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
            </li>
            <li className="mr-5 shrink-0 text-xs">
              <a
                className="block hover:text-slate-200"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn (opens in a new tab)"
                title="LinkedIn"
              >
                <span className="sr-only">LinkedIn</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                </svg>
              </a>
            </li>
            <li className="mr-5 shrink-0 text-xs">
              <a
                className="block hover:text-slate-200"
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title={profile.email}
              >
                <span className="sr-only">Email</span>
                <Mail className="h-6 w-6" aria-hidden="true" />
              </a>
            </li>
            <li className="mr-5 shrink-0 text-xs">
              <a
                className="block hover:text-slate-200"
                href={profile.agency}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Vortex Lane (opens in a new tab)"
                title="Vortex Lane"
              >
                <span className="sr-only">Vortex Lane</span>
                <Globe className="h-6 w-6" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </header>

        <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
          <section
            id="about"
            className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            aria-label="About me"
          >
            <StickySectionHeading title="About" />
            <div>
              <p className="mb-4">
                I&apos;m a software engineer based in Bengaluru who builds full-stack web apps,
                real-time dashboards, and cross-platform mobile products. I enjoy working where
                product design meets engineering — turning complex operational data and live
                telemetry into interfaces people can actually use without friction.
              </p>
              <p className="mb-4">
                Currently, I&apos;m a Software Engineer at{" "}
                <a
                  className="font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                  href="https://www.dhanvith-ventures.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Dhanvith Ventures
                </a>
                , building web and mobile software across fleet monitoring, analytics, and
                business operations. Alongside my day-to-day work, I run{" "}
                <a
                  className="font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                  href={profile.agency}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Vortex Lane
                </a>
                , a small engineering practice taking on full-stack and AI builds for teams
                that need to ship quickly. Previously, I worked remotely with Applogika on AWS
                and AI systems, interned at Ideafloats Technologies across UI/UX design and
                full-stack development, and graduated with a BCA from RNS Institute of Technology.
              </p>
              <p>
                Lately I&apos;ve been going deeper on real-time systems — sockets, stream
                processing, offline-first sync, and graceful states when feeds drop — as well as
                wireframing in Figma and building side projects like MatchPulse.
              </p>
            </div>
          </section>

          <section
            id="experience"
            className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            aria-label="Work experience"
          >
            <StickySectionHeading title="Experience" />
            <div>
              <ol className="group/list">
                {experience.map((role) => (
                  <li key={`${role.company}-${role.title}`} className="mb-12">
                    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                      <header
                        className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2"
                        aria-label={role.period}
                      >
                        {role.period}
                      </header>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            {role.link ? (
                              <a
                                className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                                href={role.link}
                                target="_blank"
                                rel="noreferrer noopener"
                                aria-label={`${role.title} at ${role.company} (opens in a new tab)`}
                              >
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                                <span>
                                  {role.title} ·{" "}
                                  <span className="inline-block">
                                    {role.company}
                                    <ExternalArrowIcon />
                                  </span>
                                </span>
                              </a>
                            ) : (
                              <div className="inline-flex items-baseline text-base font-medium leading-tight text-slate-200">
                                <span>
                                  {role.title} · {role.company}
                                </span>
                              </div>
                            )}
                          </div>
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{role.detail}</p>
                        {role.tech && role.tech.length > 0 && <TechPills items={role.tech} />}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-12">
                <a
                  className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                  href={profile.resumePath}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="View Full Résumé (opens in a new tab)"
                >
                  <span>
                    View Full{" "}
                    <span className="inline-block">
                      Résumé
                      <ExternalArrowIcon />
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </section>

          <section
            id="projects"
            className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            aria-label="Selected projects"
          >
            <StickySectionHeading title="Projects" />
            <div>
              <ul className="group/list">
                {featuredProjects.map((project) => (
                  <li key={project.title} className="mb-12">
                    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                      <div className="z-10 sm:order-2 sm:col-span-6">
                        <h3>
                          {project.link ? (
                            <a
                              className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                              href={project.link}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`${project.title} (opens in a new tab)`}
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              <span>
                                {project.title}
                                <ExternalArrowIcon />
                              </span>
                            </a>
                          ) : (
                            <span className="inline-flex items-baseline text-base font-medium leading-tight text-slate-200">
                              {project.title}
                            </span>
                          )}
                        </h3>
                        <p className="mt-2 text-sm leading-normal">
                          {project.tagline} {project.contribution}
                        </p>
                        {project.metrics && project.metrics.length > 0 && (
                          <p className="mt-2 text-xs font-medium text-slate-300">
                            {project.metrics
                              .map((m) => `${m.value} ${m.label}`)
                              .join(" · ")}
                          </p>
                        )}
                        <TechPills items={project.tech} />
                      </div>
                      {project.image && (
                        <img
                          alt={`${project.title} preview`}
                          loading="lazy"
                          width={200}
                          height={48}
                          className="aspect-video rounded border-2 border-slate-200/10 object-cover transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
                          src={project.image}
                        />
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-12">
                <Link
                  className="group inline-flex items-center font-semibold leading-tight text-slate-200"
                  aria-label="View Full Project Archive"
                  to="/archive"
                >
                  <span>
                    <span className="border-b border-transparent pb-px transition group-hover:border-teal-300 motion-reduce:transition-none">
                      View Full Project{" "}
                    </span>
                    <span className="whitespace-nowrap">
                      <span className="border-b border-transparent pb-px transition group-hover:border-teal-300 motion-reduce:transition-none">
                        Archive
                      </span>
                      <ArrowRight
                        className="ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </section>

          <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
            <p>
              Built with{" "}
              <a
                href="https://react.dev/"
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                target="_blank"
                rel="noreferrer noopener"
              >
                React
              </a>
              ,{" "}
              <a
                href="https://www.typescriptlang.org/"
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                target="_blank"
                rel="noreferrer noopener"
              >
                TypeScript
              </a>
              , and{" "}
              <a
                href="https://tailwindcss.com/"
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                target="_blank"
                rel="noreferrer noopener"
              >
                Tailwind CSS
              </a>
              . Design inspired by{" "}
              <a
                href="https://brittanychiang.com/"
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                target="_blank"
                rel="noreferrer noopener"
              >
                Brittany Chiang
              </a>
              . Reach me at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
              >
                {profile.email}
              </a>
              .
            </p>
          </footer>
        </main>
      </div>
    </SpotlightLayout>
  );
};

export default Index;
