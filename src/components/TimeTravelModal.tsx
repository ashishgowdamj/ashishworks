import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const versions = [
  {
    title: "v1",
    label: "version 1",
    to: "/v1",
    bg: "linear-gradient(135deg, #09090b 0%, #1e3a8a 100%)",
    textClass: "text-white",
    previewTitle: "HI, I'M ASHISH",
    previewSub: "Software Engineer",
  },
  {
    title: "v2",
    label: "version 2",
    to: "/v2",
    bg: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #115e59 100%)",
    textClass: "text-teal-200",
    previewTitle: "v2",
    previewSub: "Hey, I'm Ashish.",
  },
  {
    title: "v3",
    label: "version 3",
    to: "/v3",
    bg: "#ffffff",
    textClass: "text-slate-900",
    previewTitle: "Hello!",
    previewSub: "Ashish Gowda M J",
  },
  {
    title: "v4",
    label: "version 4",
    to: "/v4",
    bg: "#0a192f",
    textClass: "text-[#64ffda]",
    previewTitle: "Ashish Gowda M J.",
    previewSub: "I build across web & hardware.",
  },
];

export const TimeTravelModal: React.FC = () => {
  return (
    <div className="absolute bottom-0 right-0">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            className="inline-flex items-center px-2 py-4 font-medium text-slate-400 transition-transform hover:-translate-y-2 hover:text-teal-300"
            type="button"
          >
            <span className="sr-only">Click to time travel</span>
            <img
              alt="Spinning Tardis from Doctor Who"
              loading="lazy"
              width={100}
              height={86}
              src="/images/tardis/rotate.gif"
            />
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="DialogOverlay portal fixed inset-0 z-40 overflow-hidden backdrop-blur-sm">
            <div className="portal-inner pointer-events-none fixed inset-0">
              <div />
              <div />
              <div />
              <div />
              <div />
            </div>
          </Dialog.Overlay>

          <Dialog.Content className="DialogContent fixed left-1/2 top-1/2 z-40 flex h-full w-full -translate-x-1/2 -translate-y-1/2 justify-center rounded sm:items-center">
            <Dialog.Close asChild>
              <button
                className="absolute right-0 top-0 p-4 text-slate-400 hover:text-slate-200 focus-visible:text-slate-200"
                aria-label="Close"
                type="button"
              >
                <X className="h-7 w-7" aria-hidden="true" />
              </button>
            </Dialog.Close>

            <div style={{ perspective: "400px" }}>
              <div className="star-wars-skew">
                <Dialog.Title className="mx-auto mb-12 max-w-xs text-center text-2xl font-semibold leading-tight tracking-tight text-slate-700 sm:text-3xl lg:max-w-md lg:text-4xl">
                  Looking for a different site? Go back in time...
                </Dialog.Title>
                <div className="flex justify-center">
                  <ul
                    className="inline-grid grid-cols-1 gap-2 md:grid-cols-2"
                    aria-label="Previous iterations of Ashish's portfolio"
                  >
                    {versions.map((ver) => (
                      <li key={ver.title}>
                        <Dialog.Close asChild>
                          <Link
                            className="group relative block transition-all"
                            to={ver.to}
                            aria-label={`Ashish portfolio ${ver.label}`}
                          >
                            <div
                              className="mx-auto flex h-[108px] w-[180px] flex-col items-center justify-center rounded border-2 border-zinc-900/30 px-3 text-center drop-shadow-md group-hover:drop-shadow-xl"
                              style={{ background: ver.bg }}
                            >
                              <span className={`text-xs font-bold tracking-wide ${ver.textClass}`}>
                                {ver.previewTitle}
                              </span>
                              <span
                                className={`mt-1 text-[10px] opacity-80 ${ver.textClass}`}
                              >
                                {ver.previewSub}
                              </span>
                            </div>
                            <div className="absolute left-0 top-0 hidden h-full w-full items-center justify-center rounded border-4 border-teal-400/0 bg-zinc-900/30 align-middle opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:flex">
                              <h3 className="not-sr-only text-xl font-semibold text-white">
                                {ver.title}
                              </h3>
                            </div>
                          </Link>
                        </Dialog.Close>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <a
              className="absolute inset-x-0 bottom-0 z-40 block p-8 text-center text-xs text-slate-500 underline hover:text-slate-200 focus-visible:text-slate-200 sm:left-auto md:p-4"
              href="https://codepen.io/jasesmith/pen/qqgvZe"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Credit: A Portal to Tomorrow by @jasesmith (opens CodePen in a new tab)"
            >
              A Portal to Tomorrow by @jasesmith
            </a>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};
