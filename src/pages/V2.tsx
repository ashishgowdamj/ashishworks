import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Code, Cpu, ExternalLink, Layers, Wrench } from "lucide-react";
import { experience, profile, services, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const dotSections = [
  { id: "intro-section", label: "Intro" },
  { id: "about-section", label: "About" },
  { id: "services-section", label: "What I Do" },
  { id: "skills-section", label: "Skills" },
  { id: "experience-section", label: "Experience" },
  { id: "portfolio-section", label: "Work" },
  { id: "contact-section", label: "Contact" },
];

const V2: React.FC = () => {
  const [activeDot, setActiveDot] = useState("intro-section");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#1b1b1b] font-sans text-[#f2f2f2]">
      {/* Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:border-[#00b7c7] hover:text-[#00b7c7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Current Site
        </Link>
        <span className="rounded bg-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#00b7c7] backdrop-blur-sm">
          v2 · 2017
        </span>
      </header>

      {/* Right-side Dot Nav (signature v2 feature) */}
      <nav
        aria-label="Section dots"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {dotSections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            title={sec.label}
            onClick={() => setActiveDot(sec.id)}
            className={`h-3 w-3 rounded-full border transition ${
              activeDot === sec.id
                ? "scale-125 border-[#00b7c7] bg-[#00b7c7]"
                : "border-white/40 bg-white/20 hover:bg-[#00b7c7]"
            }`}
          />
        ))}
      </nav>

      {/* #intro-section */}
      <section
        id="intro-section"
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.6)), linear-gradient(135deg, #0054c7 0%, #00b7c7 100%)",
        }}
      >
        <h1
          className="text-4xl font-bold uppercase tracking-[0.12em] text-white sm:text-6xl"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {profile.name}
        </h1>
        <p className="mt-4 text-sm uppercase tracking-[0.25em] text-white/85 sm:text-base">
          {profile.role} &amp; Product Developer
        </p>
      </section>

      {/* #about-section */}
      <section id="about-section" className="bg-[#1b1b1b] px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Hey, I&apos;m Ashish.
          </h2>
          <img
            src="/ashish.jpg"
            alt={profile.name}
            className="mx-auto my-8 h-32 w-32 rounded-full border-2 border-[#00b7c7] object-cover"
          />
          <p className="text-lg leading-relaxed text-zinc-300">
            I&apos;m a {profile.role.toLowerCase()} in {profile.location} building full-stack web
            apps, real-time dashboards, Python desktop GUIs, and embedded-board connectivity over
            WiFi, SSH, serial, and NTRIP.
          </p>
        </div>
      </section>

      {/* #services-section */}
      <section
        id="services-section"
        className="px-6 py-24"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.65)), #2b2b2b",
        }}
      >
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-12 text-center text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            What I Do
          </h2>
          <div className="grid gap-10 sm:grid-cols-2">
            {services.slice(0, 4).map((svc, idx) => {
              const Icon = [Code, Cpu, Layers, Wrench][idx % 4];
              return (
                <div key={svc.title} className="flex items-start gap-4">
                  <Icon className="mt-1 h-7 w-7 shrink-0 text-[#00b7c7]" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{svc.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{svc.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* #skills-section */}
      <section id="skills-section" className="bg-[#1b1b1b] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2
            className="mb-12 text-center text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Skills
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 border-b border-[#00b7c7]/40 pb-2 text-sm font-bold uppercase tracking-wider text-[#00b7c7]">
                  {group.title}
                </h3>
                <ul className="space-y-1.5 text-sm text-zinc-300">
                  {group.items.map((item) => (
                    <li key={item.name}>{item.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #experience-section */}
      <section id="experience-section" className="bg-[#2a2a2a] px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-12 text-center text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Experience
          </h2>
          <div className="space-y-8">
            {experience.map((role) => (
              <div
                key={`${role.company}-${role.title}`}
                className="border-l-2 border-[#00b7c7] pl-6"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#00b7c7]">
                  {role.period}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {role.title} - {role.company}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{role.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-block border-2 border-[#00b7c7] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#00b7c7] transition hover:bg-[#00b7c7] hover:text-black"
            >
              View Resume
            </a>
          </div>
        </div>
      </section>

      {/* #portfolio-section */}
      <section id="portfolio-section" className="bg-[#1b1b1b] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2
            className="mb-14 text-center text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Some of My Work
          </h2>
          <div className="space-y-12">
            {projects.map((project) => (
              <div
                key={project.title}
                className="grid items-center gap-8 border-b border-white/10 pb-12 md:grid-cols-12"
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full rounded object-cover md:col-span-5"
                  />
                )}
                <div className={project.image ? "md:col-span-7" : "md:col-span-12"}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#00b7c7]">
                    {project.year} · {project.category}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {project.tagline} {project.contribution}
                  </p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00b7c7] hover:underline"
                    >
                      Visit Site <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #contact-section */}
      <footer id="contact-section" className="bg-[#0054c7] px-6 py-20 text-center text-white">
        <h2
          className="text-3xl font-bold"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Get In Touch
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/85">
          Looking to collaborate or hire? Let&apos;s talk.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block border-2 border-white px-7 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-[#0054c7]"
        >
          {profile.email}
        </a>
      </footer>
    </div>
  );
};

export default V2;
