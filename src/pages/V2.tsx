import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { experience, profile, services, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const V2: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className="min-h-screen font-sans text-slate-100"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 45%, #115e59 100%)",
      }}
    >
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/30 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/90 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Current Site
            </Link>
            <span className="text-xs font-semibold uppercase tracking-widest text-teal-200/80">
              v2 · 2017 Edition
            </span>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="text-xs font-semibold uppercase tracking-widest text-teal-200 hover:text-white"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-20 space-y-24">
        <section className="pt-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src="/ashish.jpg"
              alt={profile.name}
              className="h-24 w-24 rounded-full border-2 border-teal-300/40 object-cover shadow-xl"
            />
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Hey, I&apos;m Ashish.
              </h1>
              <p className="mt-3 max-w-xl text-lg text-slate-200/90">
                I&apos;m a {profile.role.toLowerCase()} in {profile.location} building web apps,
                real-time telemetry dashboards, and cross-platform GNSS tools.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-white">What I Do</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.slice(0, 4).map((svc) => (
              <div
                key={svc.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <h3 className="text-base font-semibold text-teal-200">{svc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/80">{svc.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-white">Skills</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {stack.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-white/10 bg-slate-950/25 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
                  {group.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-white">Experience</h2>
          <div className="space-y-4">
            {experience.map((role) => (
              <div
                key={`${role.company}-${role.title}`}
                className="rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {role.title} · {role.company}
                  </h3>
                  <span className="text-xs font-medium text-teal-200">{role.period}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/85">{role.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-white">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/30 p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                    {project.year} · {project.category}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-200/80">{project.tagline}</p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-200 hover:text-white"
                  >
                    View Live <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default V2;
