import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, Code2, Cpu, Layers, Mail, Send } from "lucide-react";
import { experience, profile, stack } from "@/lib/content";
import { projects } from "@/lib/projects";

const V1: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className="min-h-screen bg-white text-[#222222]"
      style={{ fontFamily: "'Lato', 'Inter', sans-serif" }}
    >
      {/* Top Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 bg-black/80 text-white backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded border border-white/25 px-3 py-1 text-xs font-medium text-zinc-200 transition hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Current Site
            </Link>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">
              {profile.name}
            </span>
          </div>
          <nav className="hidden gap-6 text-xs font-bold uppercase tracking-widest text-zinc-300 sm:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#services" className="hover:text-white">Passion</a>
            <a href="#experience" className="hover:text-white">Experience</a>
            <a href="#portfolio" className="hover:text-white">Work</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      {/* #intro */}
      <section
        id="intro"
        className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center text-white"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.72) 35%, rgba(0,0,0,0.5) 100%), linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
        }}
      >
        <h1 className="text-4xl font-light uppercase tracking-[0.25em] sm:text-6xl">
          Hi, I&apos;m Ashish
        </h1>
        <p className="mt-5 text-sm font-light uppercase tracking-[0.25em] text-zinc-300 sm:text-base">
          {profile.role} &amp; Product Developer
        </p>
        <a
          href="#about"
          aria-label="Scroll down"
          className="mt-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white/80 transition hover:border-white hover:text-white"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      </section>

      {/* #about */}
      <section id="about" className="bg-white py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-light uppercase tracking-[0.18em] text-black sm:text-3xl">
            A Little Bit About Me
          </h2>
          <img
            src="/ashish.jpg"
            alt={profile.name}
            className="mx-auto my-8 h-36 w-36 rounded-full object-cover shadow-md"
          />
          <p className="text-base leading-relaxed text-zinc-600">
            Hey! My name is {profile.name} and I&apos;m a {profile.role.toLowerCase()} working
            across full-stack web apps, real-time dashboards, Python desktop GUIs, embedded-board
            connectivity (WiFi, SSH, serial, NTRIP), and cross-platform packaging. Currently
            building at <strong className="font-semibold text-zinc-900">Dhanvith Ventures</strong>{" "}
            and running <strong className="font-semibold text-zinc-900">Vortex Lane</strong>.
          </p>

          <div className="mt-14 bg-[#F0F0F0] p-8">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-700">
              TL;DR? Self Proclamations:
            </h3>
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <Layers className="mx-auto mb-2 h-6 w-6 text-zinc-800" />
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                  Full-Stack Builder
                </p>
              </div>
              <div>
                <Cpu className="mx-auto mb-2 h-6 w-6 text-zinc-800" />
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                  Embedded &amp; Real-Time
                </p>
              </div>
              <div>
                <Code2 className="mx-auto mb-2 h-6 w-6 text-zinc-800" />
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                  Field Debugger
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #services */}
      <section id="services" className="bg-[#F0F0F0] py-24 text-center">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-14 text-2xl font-light uppercase tracking-[0.18em] text-black sm:text-3xl">
            What I Do
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Web & Mobile Apps",
                desc: "Full-stack React, TypeScript, Node.js, and React Native products built from empty repo to production.",
              },
              {
                icon: Cpu,
                title: "Real-Time & GNSS",
                desc: "Live MQTT/Socket.IO telemetry dashboards, Leaflet maps, and Python desktop GUIs talking to GNSS hardware.",
              },
              {
                icon: Code2,
                title: "Packaging & Ops",
                desc: "PyInstaller, Inno Setup, macOS DMG installers, auto-updaters, and soak-tested field reliability.",
              },
            ].map((svc) => (
              <div key={svc.title}>
                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#222222] text-white">
                  <svc.icon className="h-9 w-9" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black">
                  {svc.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #experience */}
      <section id="experience" className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-12 text-center text-2xl font-light uppercase tracking-[0.18em] text-black sm:text-3xl">
            Experience
          </h2>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-6">
              {experience.map((role) => (
                <div
                  key={`${role.company}-${role.title}`}
                  className="border-l-2 border-[#222222] pl-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {role.period}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-black">
                    {role.title} · {role.company}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{role.detail}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                Some technologies I&apos;ve worked with:
              </h3>
              <div className="flex flex-wrap gap-2">
                {stack.flatMap((g) => g.items).map((item) => (
                  <span
                    key={item.name}
                    className="border border-zinc-300 bg-[#F8F8F8] px-3 py-1.5 text-xs font-medium text-zinc-800"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #resume */}
      <section
        id="resume"
        className="py-20 text-center text-white"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
        }}
      >
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-2xl font-light uppercase tracking-[0.2em] sm:text-3xl">
            Check out my résumé!
          </h2>
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-block border-2 border-white px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
          >
            Grab A Copy
          </a>
        </div>
      </section>

      {/* #portfolio */}
      <section id="portfolio" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-14 text-center text-2xl font-light uppercase tracking-[0.18em] text-black sm:text-3xl">
            What I&apos;ve Done
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group flex flex-col justify-between border border-zinc-200 bg-[#F9F9F9] p-6 transition hover:border-zinc-900"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                    {project.year} · {project.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-black">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.tagline}</p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-blue-700 hover:underline"
                  >
                    View Project
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #contact */}
      <section id="contact" className="bg-[#F0F0F0] py-20 text-center">
        <div className="mx-auto max-w-xl px-6">
          <Send className="mx-auto mb-4 h-9 w-9 text-[#222222]" />
          <h2 className="text-2xl font-light uppercase tracking-[0.18em] text-black">
            Get In Touch!
          </h2>
          <p className="mt-3 text-sm text-zinc-600">
            Whether you have an idea for a project or just want to chat, feel free to shoot me an
            email!
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block border-2 border-[#222222] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#222222] transition hover:bg-[#222222] hover:text-white"
          >
            Say Hello
          </a>
        </div>
      </section>

      <footer className="bg-[#222222] py-10 text-center text-xs text-zinc-400">
        <div className="flex justify-center gap-4 pb-4">
          <a href={profile.github} target="_blank" rel="noreferrer noopener" className="hover:text-white">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-white">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-white">
            <Mail className="inline h-3.5 w-3.5" />
          </a>
        </div>
        <p>© {profile.name}</p>
      </footer>
    </div>
  );
};

export default V1;
