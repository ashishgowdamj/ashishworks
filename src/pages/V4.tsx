import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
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
      <header
        className="sticky top-0 z-40 border-b border-[#233554]/60 px-6 py-4 backdrop-blur-md md:px-12"
        style={{ backgroundColor: "rgba(10, 25, 47, 0.85)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded border border-[#64ffda] px-3 py-1.5 font-mono text-xs text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Current Site
            </Link>
            <span className="font-mono text-xs text-[#8892b0]">v4 · 2020 Edition</span>
          </div>
          <nav className="hidden items-center gap-6 font-mono text-xs text-[#ccd6f6] md:flex">
            <a href="#v4-about" className="hover:text-[#64ffda]">
              <span className="text-[#64ffda]">01.</span> About
            </a>
            <a href="#v4-jobs" className="hover:text-[#64ffda]">
              <span className="text-[#64ffda]">02.</span> Experience
            </a>
            <a href="#v4-projects" className="hover:text-[#64ffda]">
              <span className="text-[#64ffda]">03.</span> Work
            </a>
            <a href="#v4-contact" className="hover:text-[#64ffda]">
              <span className="text-[#64ffda]">04.</span> Contact
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded border border-[#64ffda] px-3 py-1.5 text-[#64ffda] hover:bg-[#64ffda]/10"
            >
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 md:px-12">
        <section className="flex min-h-[85vh] flex-col justify-center py-20">
          <p className="mb-4 font-mono text-sm text-[#64ffda]">Hi, my name is</p>
          <h1 className="text-4xl font-bold text-[#ccd6f6] sm:text-6xl lg:text-7xl">
            {profile.name}.
          </h1>
          <h2 className="mt-2 text-3xl font-bold text-[#8892b0] sm:text-5xl lg:text-6xl">
            I build systems across web &amp; hardware.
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
          <div className="mt-10">
            <a
              href={`mailto:${profile.email}`}
              className="inline-block rounded border border-[#64ffda] px-7 py-4 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              Get In Touch
            </a>
          </div>
        </section>

        <section id="v4-about" className="py-20">
          <h2 className="mb-10 flex items-center text-2xl font-bold text-[#ccd6f6]">
            <span className="mr-2 font-mono text-lg font-normal text-[#64ffda]">01.</span>
            About Me
            <span className="ml-5 h-px flex-1 bg-[#233554]" />
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-4 text-sm leading-relaxed md:col-span-2">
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
              <ul className="grid grid-cols-2 gap-2 pt-2 font-mono text-xs">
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
            <div className="mx-auto w-56">
              <div className="relative rounded border-2 border-[#64ffda] p-1">
                <img
                  src="/ashish.jpg"
                  alt={profile.name}
                  className="aspect-square w-full rounded object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="v4-jobs" className="py-20">
          <h2 className="mb-10 flex items-center text-2xl font-bold text-[#ccd6f6]">
            <span className="mr-2 font-mono text-lg font-normal text-[#64ffda]">02.</span>
            Where I&apos;ve Worked
            <span className="ml-5 h-px flex-1 bg-[#233554]" />
          </h2>
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex overflow-x-auto border-b border-[#233554] md:w-56 md:flex-col md:border-b-0 md:border-l">
              {experience.map((role, idx) => (
                <button
                  key={`${role.company}-${role.title}`}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`whitespace-nowrap px-4 py-3 text-left font-mono text-xs transition ${
                    activeTab === idx
                      ? "border-b-2 border-[#64ffda] bg-[#112240] text-[#64ffda] md:border-b-0 md:border-l-2"
                      : "text-[#8892b0] hover:bg-[#112240]/60 hover:text-[#64ffda]"
                  }`}
                >
                  {role.company}
                </button>
              ))}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-[#ccd6f6]">
                {selectedRole.title}{" "}
                <span className="text-[#64ffda]">@ {selectedRole.company}</span>
              </h3>
              <p className="mt-1 font-mono text-xs text-[#8892b0]">{selectedRole.period}</p>
              <p className="mt-4 text-sm leading-relaxed">{selectedRole.detail}</p>
            </div>
          </div>
        </section>

        <section id="v4-projects" className="py-20">
          <h2 className="mb-10 flex items-center text-2xl font-bold text-[#ccd6f6]">
            <span className="mr-2 font-mono text-lg font-normal text-[#64ffda]">03.</span>
            Some Things I&apos;ve Built
            <span className="ml-5 h-px flex-1 bg-[#233554]" />
          </h2>
          <div className="space-y-12">
            {featured.map((project) => (
              <div
                key={project.title}
                className="grid items-center gap-6 rounded-md bg-[#112240] p-6 md:grid-cols-12"
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full rounded object-cover md:col-span-5"
                  />
                )}
                <div className={project.image ? "md:col-span-7" : "md:col-span-12"}>
                  <p className="font-mono text-xs text-[#64ffda]">Featured Project</p>
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#ccd6f6]">{project.title}</h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[#ccd6f6] hover:text-[#64ffda]"
                        aria-label={project.title}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed">
                    {project.tagline} {project.contribution}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-3 font-mono text-xs text-[#a8b2d1]">
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mb-6 mt-16 text-center text-xl font-bold text-[#ccd6f6]">
            Other Noteworthy Projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between rounded bg-[#112240] p-6"
              >
                <div>
                  <h4 className="text-base font-bold text-[#ccd6f6]">{project.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed">{project.tagline}</p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#8892b0]">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="v4-contact" className="py-24 text-center">
          <p className="font-mono text-sm text-[#64ffda]">04. What&apos;s Next?</p>
          <h2 className="mt-3 text-4xl font-bold text-[#ccd6f6]">Get In Touch</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed">
            Whether you have a question, a project, or just want to say hi, my inbox is always
            open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block rounded border border-[#64ffda] px-7 py-4 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
          >
            Say Hello
          </a>
        </section>
      </main>
    </div>
  );
};

export default V4;
