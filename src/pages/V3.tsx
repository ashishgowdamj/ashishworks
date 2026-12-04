import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { education, experience, profile, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const V3: React.FC = () => {
  const [night, setNight] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        night ? "bg-[#171c28] text-[#afafbf]" : "bg-white text-[#444452]"
      }`}
    >
      {/* Top Bar with Day/Night toggle */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-6 sm:px-16">
        <Link
          to="/"
          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest ${
            night ? "text-[#e7e7e7]" : "text-[#007bff]"
          } hover:underline`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Current Site
        </Link>

        <div className="flex items-center gap-3">
          <Sun className={`h-4 w-4 ${night ? "text-slate-500" : "text-amber-500"}`} />
          <button
            type="button"
            role="switch"
            aria-checked={night}
            aria-label="Toggle night mode"
            onClick={() => setNight((n) => !n)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              night ? "bg-[#4caf50]" : "bg-slate-300"
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                night ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <Moon className={`h-4 w-4 ${night ? "text-blue-400" : "text-slate-400"}`} />
        </div>
      </header>

      {/* Full-height Intro */}
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-[1440px] flex-col justify-around px-8 py-16 sm:px-20 lg:px-28">
        <h1
          className={`text-3xl font-light sm:text-4xl ${
            night ? "text-[#e7e7e7]" : "text-[#444452]"
          }`}
        >
          Hello! 👋
        </h1>
        <h2
          className={`max-w-2xl text-2xl font-light leading-relaxed sm:text-4xl sm:leading-snug ${
            night ? "text-[#e7e7e7]" : "text-[#444452]"
          }`}
        >
          I&apos;m <strong className="font-bold">{profile.name}</strong>, a software engineer
          focused on building real-time dashboards, Python desktop GUIs, and full-stack web &amp;
          mobile apps 👨‍💻
        </h2>
        <h3 className="text-base font-normal sm:text-xl">
          <span>Get in touch 👉 </span>
          <a
            href={`mailto:${profile.email}`}
            className={`border-b-2 border-[#007bff] pb-0.5 font-medium transition hover:bg-[#007bff] hover:text-white ${
              night ? "text-[#e7e7e7]" : "text-[#444452]"
            }`}
          >
            {profile.email}
          </a>
        </h3>
      </section>

      <main className="mx-auto max-w-[1200px] space-y-24 px-8 pb-24 sm:px-20">
        {/* Background */}
        <section className="flex flex-col gap-6 md:flex-row">
          <div className="shrink-0 text-sm font-bold uppercase tracking-[2px] text-[#007bff] md:mr-16 md:w-[200px] md:text-right">
            Background
          </div>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed">
            <p>
              I&apos;m currently a Software Engineer at{" "}
              <strong className={night ? "text-[#e7e7e7]" : "text-[#222222]"}>
                Dhanvith Ventures
              </strong>
              , building web, mobile, and desktop software across fleet monitoring, analytics, and
              GNSS hardware tooling.
            </p>
            <p>
              Previously, I worked remotely with{" "}
              <strong className={night ? "text-[#e7e7e7]" : "text-[#222222]"}>Applogika</strong> on
              AWS and AI systems, interned at{" "}
              <strong className={night ? "text-[#e7e7e7]" : "text-[#222222]"}>
                Ideafloats Technologies
              </strong>{" "}
              across UI/UX design and full-stack development, and graduated with a BCA from{" "}
              {education.institution} ({education.score}).
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="flex flex-col gap-6 md:flex-row">
          <div className="shrink-0 text-sm font-bold uppercase tracking-[2px] text-[#007bff] md:mr-16 md:w-[200px] md:text-right">
            Skills
          </div>
          <div className="grid flex-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((group) => (
              <div key={group.title}>
                <h3
                  className={`mb-2 text-xs font-bold uppercase tracking-wider ${
                    night ? "text-[#e7e7e7]" : "text-[#222222]"
                  }`}
                >
                  {group.title}
                </h3>
                <ul className="space-y-1 text-sm">
                  {group.items.map((item) => (
                    <li key={item.name}>{item.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="flex flex-col gap-6 md:flex-row">
          <div className="shrink-0 text-sm font-bold uppercase tracking-[2px] text-[#007bff] md:mr-16 md:w-[200px] md:text-right">
            Experience
          </div>
          <div className="flex-1 max-w-2xl space-y-6">
            {experience.map((role) => (
              <div
                key={`${role.company}-${role.title}`}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3
                    className={`text-base font-bold ${
                      night ? "text-[#e7e7e7]" : "text-[#222222]"
                    }`}
                  >
                    {role.company}
                  </h3>
                  <p className="text-sm">{role.title}</p>
                </div>
                <span className="font-mono text-xs opacity-75">{role.period}</span>
              </div>
            ))}
            <div className="pt-4">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer noopener"
                className={`inline-flex items-center gap-1.5 text-base font-semibold hover:text-[#007bff] ${
                  night ? "text-[#e7e7e7]" : "text-[#222222]"
                }`}
              >
                View My Resume 👉
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="flex flex-col gap-6 md:flex-row">
          <div className="shrink-0 text-sm font-bold uppercase tracking-[2px] text-[#007bff] md:mr-16 md:w-[200px] md:text-right">
            Featured Projects
          </div>
          <div className="flex-1 max-w-2xl space-y-14">
            {featured.map((project) => (
              <div key={project.title} className="space-y-3">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full rounded border border-slate-200/20 object-cover shadow-sm"
                  />
                )}
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    className={`text-base font-bold ${
                      night ? "text-[#e7e7e7]" : "text-[#222222]"
                    }`}
                  >
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#007bff] hover:underline"
                    >
                      Visit <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-sm leading-relaxed">
                  {project.tagline} {project.contribution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Projects */}
        <section className="flex flex-col gap-6 md:flex-row">
          <div className="shrink-0 text-sm font-bold uppercase tracking-[2px] text-[#007bff] md:mr-16 md:w-[200px] md:text-right">
            Other Projects
          </div>
          <div className="flex-1 max-w-2xl space-y-8">
            {others.map((project) => (
              <div key={project.title}>
                <h3
                  className={`text-base font-bold ${
                    night ? "text-[#e7e7e7]" : "text-[#222222]"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed">{project.tagline}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#007bff] px-2 py-0.5 font-mono text-[11px] font-bold text-[#007bff]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-8 py-12 text-xs sm:flex-row sm:px-20">
        <p>Developed by {profile.name}</p>
        <div className="flex gap-6 font-bold uppercase tracking-widest text-[#007bff]">
          <a href={`mailto:${profile.email}`} className="hover:underline">
            Email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer noopener" className="hover:underline">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="hover:underline">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
};

export default V3;
