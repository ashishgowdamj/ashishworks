import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { education, experience, profile, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const V3: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-700">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Current Site
        </Link>
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          v3 · 2018 Edition
        </span>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-24 pt-10">
        <section className="mb-24">
          <p className="text-2xl font-normal text-slate-800 sm:text-3xl">Hello! 👋</p>
          <h1 className="mt-6 max-w-2xl text-3xl font-light leading-snug text-slate-800 sm:text-4xl">
            I&apos;m <strong className="font-semibold text-slate-950">{profile.name}</strong>, a
            software engineer focused on building real-time dashboards, Python desktop GUIs, and
            full-stack web &amp; mobile apps.
          </h1>
          <p className="mt-8 text-base text-slate-600">
            Get in touch{" "}
            <a
              href={`mailto:${profile.email}`}
              className="border-b-2 border-blue-600 pb-0.5 font-medium text-slate-900 transition hover:bg-blue-600 hover:text-white"
            >
              {profile.email}
            </a>
          </p>
        </section>

        <section className="mb-20 grid gap-6 md:grid-cols-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 md:col-span-3">
            Background
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 md:col-span-9">
            <p>
              I&apos;m currently a Software Engineer at{" "}
              <strong className="font-semibold text-slate-900">Dhanvith Ventures</strong>,
              building web, mobile, and desktop software across fleet monitoring, analytics, and
              GNSS hardware tooling.
            </p>
            <p>
              Previously, I worked remotely with{" "}
              <strong className="font-semibold text-slate-900">Applogika</strong> on AWS and AI
              systems, interned at{" "}
              <strong className="font-semibold text-slate-900">Ideafloats Technologies</strong>{" "}
              across UI/UX design and full-stack development, and graduated with a BCA from{" "}
              {education.institution} ({education.score}).
            </p>
          </div>
        </section>

        <section className="mb-20 grid gap-6 md:grid-cols-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 md:col-span-3">
            Skills
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            {stack.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  {group.title}
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {group.items.map((item) => (
                    <li key={item.name}>{item.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 grid gap-6 md:grid-cols-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 md:col-span-3">
            Experience
          </h2>
          <div className="space-y-6 md:col-span-9">
            {experience.map((role) => (
              <div
                key={`${role.company}-${role.title}`}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{role.company}</h3>
                  <p className="text-sm text-slate-600">{role.title}</p>
                </div>
                <span className="font-mono text-xs text-slate-400">{role.period}</span>
              </div>
            ))}
            <div className="pt-4">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-blue-600"
              >
                View My Resume <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="mb-20 grid gap-6 md:grid-cols-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 md:col-span-3">
            Featured Projects
          </h2>
          <div className="space-y-12 md:col-span-9">
            {featured.map((project) => (
              <div key={project.title} className="space-y-3">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full rounded-md border border-slate-200 object-cover shadow-sm"
                  />
                )}
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-900">{project.title}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {project.tagline} {project.contribution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 md:col-span-3">
            Other Projects
          </h2>
          <div className="space-y-6 md:col-span-9">
            {others.map((project) => (
              <div key={project.title}>
                <h3 className="text-sm font-semibold text-slate-900">{project.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{project.tagline}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-blue-200 px-2 py-0.5 font-mono text-[11px] text-blue-700"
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
    </div>
  );
};

export default V3;
