import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Folder } from "lucide-react";
import { education, experience, profile } from "@/lib/content";
import { projects } from "@/lib/projects";

const V4: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const selectedRole = experience[activeTab] ?? experience[0];
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div
      className="min-h-screen font-sans text-[#8892b0]"
      style={{ backgroundColor: "#0a192f" }}
    >
      {/* Top Nav */}
      <header
        className="sticky top-0 z-40 px-6 py-5 backdrop-blur-md md:px-12"
        style={{ backgroundColor: "rgba(10, 25, 47, 0.85)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded border border-[#64ffda] px-3 py-1.5 font-mono text-xs text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Current Site
            </Link>
            <span className="font-mono text-xs text-[#64ffda]">v4</span>
          </div>
          <nav className="hidden items-center gap-7 font-mono text-[13px] text-[#ccd6f6] md:flex">
            <a href="#v4-about" className="hover:text-[#64ffda]">
              <span className="mr-1 text-[#64ffda]">01.</span>About
            </a>
            <a href="#v4-jobs" className="hover:text-[#64ffda]">
              <span className="mr-1 text-[#64ffda]">02.</span>Experience
            </a>
            <a href="#v4-projects" className="hover:text-[#64ffda]">
              <span className="mr-1 text-[#64ffda]">03.</span>Work
            </a>
            <a href="#v4-contact" className="hover:text-[#64ffda]">
              <span className="mr-1 text-[#64ffda]">04.</span>Contact
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded border border-[#64ffda] px-4 py-2 text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              Resume
            </a>
          </nav>
        </div>
      </header>

      {/* Fixed Left Social Rail (signature v4) */}
      <div className="fixed bottom-0 left-10 z-30 hidden flex-col items-center gap-6 lg:flex">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub"
          className="text-[#a8b2d1] transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="LinkedIn"
          className="text-[#a8b2d1] transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        <div className="h-24 w-px bg-[#a8b2d1]" />
      </div>

      {/* Fixed Right Email Rail (signature v4) */}
      <div className="fixed bottom-0 right-10 z-30 hidden flex-col items-center gap-6 lg:flex">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-xs tracking-widest text-[#a8b2d1] transition hover:-translate-y-1 hover:text-[#64ffda]"
          style={{ writingMode: "vertical-rl" }}
        >
          {profile.email}
        </a>
        <div className="h-24 w-px bg-[#a8b2d1]" />
      </div>

      <main className="mx-auto max-w-[1000px] px-6 sm:px-12 lg:px-16">
        {/* Hero */}
        <section className="flex min-h-[88vh] flex-col justify-center py-20">
          <p className="mb-5 font-mono text-base text-[#64ffda]">Hi, my name is</p>
          <h1 className="text-4xl font-bold leading-tight text-[#ccd6f6] sm:text-6xl lg:text-7xl">
            {profile.name}.
          </h1>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-[#8892b0] sm:text-5xl lg:text-6xl">
            I build things for web &amp; hardware.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed">
            I&apos;m a software engineer working across full-stack web apps, real-time dashboards,
            Python desktop GUIs, and embedded-board connectivity. Currently building at{" "}
            <a
              href="https://www.dhanvith-ventures.com"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#64ffda] hover:underline"
            >
              Dhanvith Ventures
            </a>
            .
          </p>
          <div className="mt-12">
            <a
              href={`mailto:${profile.email}`}
              className="inline-block rounded border border-[#64ffda] px-7 py-4 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              Get In Touch
            </a>
          </div>
        </section>

        {/* 01. About */}
        <section id="v4-about" className="py-24">
          <h2 className="mb-10 flex items-center text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
            <span className="mr-3 font-mono text-lg font-normal text-[#64ffda]">01.</span>
            About Me
            <span className="ml-5 h-px max-w-xs flex-1 bg-[#233554]" />
          </h2>
          <div className="grid gap-12 md:grid-cols-5">
            <div className="space-y-4 text-base leading-relaxed md:col-span-3">
              <p>
                Hello! I&apos;m Ashish, a software engineer based in Bengaluru comfortable
                debugging across the software, the device, and the deployment environment.
              </p>
              <p>
                My work spans MQTT/Socket.IO telemetry platforms, Python desktop GUIs over serial,
                WiFi, and SSH, cross-platform packaging (PyInstaller, Inno Setup, macOS DMG), and
                cloud-backed AI workflows. I graduated with a BCA from {education.institution} (
                {education.score}).
              </p>
              <p>Here are a few technologies I&apos;ve been working with recently:</p>
              <ul className="grid grid-cols-2 gap-2 pt-1 font-mono text-[13px]">
                {[
                  "TypeScript / React",
                  "Python / PyInstaller",
                  "Node.js / Express",
                  "PostgreSQL / Supabase",
                  "Socket.IO / MQTT",
                  "React Native / Expo",
                ].map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-[#64ffda]">▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-auto w-64 md:col-span-2">
              <div className="group relative">
                <div className="absolute left-4 top-4 h-full w-full rounded border-2 border-[#64ffda] transition group-hover:translate-x-1 group-hover:translate-y-1" />
                <img
                  src="/ashish.jpg"
                  alt={profile.name}
                  className="relative z-10 aspect-square w-full rounded object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 02. Experience */}
        <section id="v4-jobs" className="mx-auto max-w-3xl py-24">
          <h2 className="mb-10 flex items-center text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
            <span className="mr-3 font-mono text-lg font-normal text-[#64ffda]">02.</span>
            Where I&apos;ve Worked
            <span className="ml-5 h-px max-w-xs flex-1 bg-[#233554]" />
          </h2>
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex overflow-x-auto border-b border-[#233554] md:w-52 md:flex-col md:border-b-0 md:border-l">
              {experience.map((role, idx) => (
                <button
                  key={`${role.company}-${role.title}`}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`whitespace-nowrap px-4 py-3 text-left font-mono text-[13px] transition ${
                    activeTab === idx
                      ? "border-b-2 border-[#64ffda] bg-[#112240] text-[#64ffda] md:border-b-0 md:border-l-2"
                      : "text-[#8892b0] hover:bg-[#112240]/60 hover:text-[#64ffda]"
                  }`}
                >
                  {role.company}
                </button>
              ))}
            </div>
            <div className="flex-1 pt-1">
              <h3 className="text-xl font-semibold text-[#ccd6f6]">
                {selectedRole.title}{" "}
                <span className="text-[#64ffda]">@ {selectedRole.company}</span>
              </h3>
              <p className="mt-1 font-mono text-[13px] text-[#a8b2d1]">{selectedRole.period}</p>
              <p className="mt-5 text-base leading-relaxed">{selectedRole.detail}</p>
            </div>
          </div>
        </section>

        {/* 03. Featured Projects (overlapping alternating 12-col layout) */}
        <section id="v4-projects" className="py-24">
          <h2 className="mb-12 flex items-center text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
            <span className="mr-3 font-mono text-lg font-normal text-[#64ffda]">03.</span>
            Some Things I&apos;ve Built
            <span className="ml-5 h-px max-w-xs flex-1 bg-[#233554]" />
          </h2>

          <div className="space-y-24">
            {featured.map((project, idx) => {
              const isOdd = idx % 2 === 1;
              return (
                <div key={project.title} className="relative grid items-center md:grid-cols-12">
                  <div
                    className={`md:col-span-7 ${
                      isOdd ? "md:col-start-6 md:row-start-1" : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    {project.image ? (
                      <div className="overflow-hidden rounded bg-[#112240] shadow-xl">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="aspect-video w-full object-cover opacity-85 transition hover:opacity-100"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-video w-full items-center justify-center rounded border border-[#233554] bg-[#112240] p-8 font-mono text-sm text-[#64ffda]">
                        {project.title}
                      </div>
                    )}
                  </div>

                  <div
                    className={`relative z-10 mt-4 md:col-span-6 md:row-start-1 md:mt-0 ${
                      isOdd ? "md:col-start-1 md:text-left" : "md:col-start-7 md:text-right"
                    }`}
                  >
                    <p className="font-mono text-xs text-[#64ffda]">Featured Project</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#ccd6f6]">{project.title}</h3>
                    <div className="mt-4 rounded bg-[#112240] p-6 text-sm leading-relaxed text-[#a8b2d1] shadow-xl">
                      {project.tagline} {project.contribution}
                    </div>
                    <ul
                      className={`mt-4 flex flex-wrap gap-3 font-mono text-xs text-[#a8b2d1] ${
                        isOdd ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      {project.tech.slice(0, 6).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {project.link && (
                      <div
                        className={`mt-3 flex ${isOdd ? "md:justify-start" : "md:justify-end"}`}
                      >
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-[#ccd6f6] hover:text-[#64ffda]"
                          aria-label={project.title}
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <h3 className="mb-8 mt-28 text-center text-2xl font-bold text-[#ccd6f6]">
            Other Noteworthy Projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between rounded bg-[#112240] p-7 shadow-lg transition hover:-translate-y-1.5"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <Folder className="h-9 w-9 text-[#64ffda]" strokeWidth={1.5} />
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[#a8b2d1] hover:text-[#64ffda]"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-[#ccd6f6]">{project.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#a8b2d1]">{project.tagline}</p>
                </div>
                <ul className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-[#8892b0]">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Contact */}
        <section id="v4-contact" className="py-28 text-center">
          <p className="font-mono text-base text-[#64ffda]">04. What&apos;s Next?</p>
          <h2 className="mt-3 text-4xl font-bold text-[#ccd6f6] sm:text-5xl">Get In Touch</h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed">
            Whether you have a question, a project, or just want to say hi, my inbox is always
            open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block rounded border border-[#64ffda] px-8 py-4 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
          >
            Say Hello
          </a>
        </section>

        <footer className="pb-10 text-center font-mono text-xs text-[#8892b0]">
          Built by {profile.name}
        </footer>
      </main>
    </div>
  );
};

export default V4;
