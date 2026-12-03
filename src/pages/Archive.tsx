import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SpotlightLayout } from "@/components/SpotlightLayout";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";

const Archive: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <SpotlightLayout>
      <div className="lg:py-24">
        <Link
          className="group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300"
          to="/"
        >
          <ArrowLeft
            className="mr-1 h-4 w-4 transition-transform group-hover:-translate-x-2 motion-reduce:transition-none"
            aria-hidden="true"
          />
          {profile.name}
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          All Projects
        </h1>

        <table id="content" className="mt-12 w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-slate-900/75 px-6 py-5 backdrop-blur">
            <tr>
              <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Year</th>
              <th className="py-4 pr-8 text-sm font-semibold text-slate-200">Project</th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">
                Made at
              </th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">
                Built with
              </th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 sm:table-cell">
                Link
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const displayLink = project.link || project.repo;
              const linkLabel = displayLink
                ? displayLink.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
                : null;

              return (
                <tr
                  key={project.title}
                  className="border-b border-slate-300/10 last:border-none"
                >
                  <td className="py-4 pr-4 align-top text-sm">
                    <div className="translate-y-px">{project.year}</div>
                  </td>
                  <td className="py-4 pr-4 align-top font-semibold leading-snug text-slate-200">
                    <div>
                      <div className="block sm:hidden">
                        {displayLink ? (
                          <a
                            className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                            href={displayLink}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${project.title} (opens in a new tab)`}
                          >
                            <span>
                              {project.title}
                              <ArrowUpRight
                                className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        ) : (
                          <span>{project.title}</span>
                        )}
                      </div>
                      <div className="hidden sm:block">{project.title}</div>
                      <p className="mt-1 text-xs font-normal text-slate-400">
                        {project.tagline}
                      </p>
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 align-top text-sm lg:table-cell">
                    <div className="translate-y-px whitespace-nowrap">
                      {project.madeAt || "-"}
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 align-top lg:table-cell">
                    <ul className="flex -translate-y-1.5 flex-wrap">
                      {project.tech.map((tech) => (
                        <li key={tech} className="my-1 mr-1.5">
                          <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                            {tech}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="hidden py-4 align-top sm:table-cell">
                    {displayLink && linkLabel ? (
                      <ul className="translate-y-1">
                        <li className="mb-1 flex items-center">
                          <a
                            className="group/link inline-flex items-baseline text-sm font-medium leading-tight text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                            href={displayLink}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${linkLabel} (opens in a new tab)`}
                          >
                            <span className="inline-block whitespace-nowrap">
                              {linkLabel}
                              <ArrowUpRight
                                className="ml-0.5 inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        </li>
                      </ul>
                    ) : (
                      <span className="text-xs capitalize text-slate-500">
                        {project.status}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SpotlightLayout>
  );
};

export default Archive;
