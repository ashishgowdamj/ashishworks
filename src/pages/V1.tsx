import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, Code2, Cpu, Layers, Mail } from "lucide-react";
import { experience, profile, services, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const V1: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:border-teal-400/60 hover:text-teal-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Current Site
            </Link>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              v1 · 2016 Edition
            </span>
          </div>
          <nav className="hidden gap-6 text-xs font-semibold uppercase tracking-widest text-zinc-400 sm:flex">
            <a href="#v1-about" className="hover:text-white">About</a>
            <a href="#v1-passion" className="hover:text-white">Passion</a>
            <a href="#v1-experience" className="hover:text-white">Experience</a>
            <a href="#v1-work" className="hover:text-white">Work</a>
            <a href="#v1-contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(30, 58, 138, 0.35), rgba(9, 9, 11, 0.96) 70%)",
        }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
          Bengaluru, India
        </p>
        <h1 className="text-4xl font-light tracking-[0.18em] text-white sm:text-6xl">
          HI, I&apos;M ASHISH
        </h1>
        <p className="mt-4 max-w-lg text-sm font-normal tracking-wide text-zinc-300 sm:text-base">
          {profile.role} · Real-Time Systems, Desktop GUIs &amp; Full-Stack Web
        </p>
        <a
          href="#v1-about"
          aria-label="Scroll to about"
          className="mt-16 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-zinc-300 transition hover:border-white hover:text-white"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      </section>

      <section id="v1-about" className="bg-white py-24 text-zinc-800">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-light uppercase tracking-[0.2em] text-zinc-900">
            A Little About Me
          </h2>
          <img
            src="/ashish.jpg"
            alt={profile.name}
            className="mx-auto my-8 h-32 w-32 rounded-full object-cover shadow-md"
          />
          <p className="leading-relaxed text-zinc-600">
            I&apos;m {profile.name}, a {profile.role.toLowerCase()} working across full-stack web
            apps, real-time dashboards, Python desktop GUIs, embedded-board connectivity (WiFi,
            SSH, serial, NTRIP), and cross-platform packaging. Currently building at{" "}
            <span className="font-medium text-zinc-900">Dhanvith Ventures</span> and running{" "}
            <span className="font-medium text-zinc-900">Vortex Lane</span>.
          </p>
        </div>
      </section>

      <section id="v1-passion" className="bg-zinc-100 py-24 text-zinc-800">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-14 text-center text-2xl font-light uppercase tracking-[0.2em] text-zinc-900">
            What I Do
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Full-Stack Web & Mobile",
                desc: services[0].detail,
              },
              {
                icon: Cpu,
                title: "Real-Time & Embedded",
                desc: "Live MQTT telemetry, Socket.IO dashboards, and Python GUIs talking to GNSS hardware over serial, WiFi, and SSH.",
              },
              {
                icon: Code2,
                title: "Packaging & Reliability",
                desc: "PyInstaller, Inno Setup, macOS DMG, automated test suites, and field-tested debugging across software and deployment.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900 text-teal-300">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="v1-experience" className="bg-white py-24 text-zinc-800">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-12 text-center text-2xl font-light uppercase tracking-[0.2em] text-zinc-900">
            Experience
          </h2>
          <div className="space-y-8">
            {experience.map((role) => (
              <div
                key={`${role.company}-${role.title}`}
                className="border-l-2 border-zinc-900 pl-6"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  {role.period}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-zinc-900">
                  {role.title} · {role.company}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{role.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {stack.flatMap((g) => g.items).map((item) => (
              <span
                key={item.name}
                className="rounded border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="v1-work" className="bg-zinc-900 py-24 text-zinc-100">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-14 text-center text-2xl font-light uppercase tracking-[0.2em] text-white">
            What I&apos;ve Done
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between rounded border border-white/10 bg-zinc-950/60 p-6"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-teal-400">
                    {project.year} · {project.domain}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{project.tagline}</p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-teal-300 hover:underline"
                  >
                    Visit Site
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="v1-contact" className="bg-zinc-950 py-20 text-center text-zinc-400">
        <div className="mx-auto max-w-xl px-6">
          <Mail className="mx-auto mb-4 h-8 w-8 text-teal-300" />
          <h2 className="text-xl font-light uppercase tracking-[0.2em] text-white">
            Get In Touch
          </h2>
          <p className="mt-3 text-sm">
            Have a project or role in mind? Reach out anytime.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-zinc-950"
          >
            Say Hello
          </a>
        </div>
      </footer>
    </div>
  );
};

export default V1;
