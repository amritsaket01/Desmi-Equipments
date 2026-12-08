"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "@/components/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Project } from "@/content/company";

type ProjectGalleryProps = {
  projects: Project[];
  variant?: "full" | "compact";
};

const ASYMMETRIC_SPANS = [
  { cell: "lg:col-span-7", ratio: "aspect-[16/10]" },
  { cell: "lg:col-span-5", ratio: "aspect-[4/3]" },
  { cell: "lg:col-span-5", ratio: "aspect-[4/3]" },
  { cell: "lg:col-span-7", ratio: "aspect-[16/10]" },
];

export function ProjectGallery({ projects, variant = "full" }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.setTimeout(() => trigger.focus(), 0);
    }
  }, []);

  const step = useCallback(
    (direction: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + projects.length) % projects.length;
      });
    },
    [projects.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, step]);

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;

  return (
    <>
      <ul
        className={
          variant === "compact"
            ? "mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8"
            : "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10"
        }
      >
        {projects.map((project, index) => {
          const layout = ASYMMETRIC_SPANS[index % ASYMMETRIC_SPANS.length];

          return (
            <li
              key={project.slug}
              className={
                variant === "compact" ? "" : `md:col-span-1 ${layout.cell}`
              }
            >
              <article className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setActiveIndex(index);
                  }}
                  className={`relative block w-full overflow-hidden text-left ${project.fit === "contain" ? "bg-gradient-to-b from-white to-mist" : "bg-mist"}`}
                  aria-label={`Open project details: ${project.customer} — ${project.product}`}
                >
                  <div
                    className={`relative w-full ${
                      variant === "compact" ? "aspect-[4/3]" : layout.ratio
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 58vw"
                      className={`transition-transform duration-700 group-hover:scale-[1.04] ${
                        project.fit === "contain" ? "object-contain p-6" : "object-cover"
                      }`}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="glass-chip absolute top-3 left-3 rounded-md px-2.5 py-1.5 font-display text-[0.72rem] font-bold tracking-[0.06em] text-navy">
                      {String(index + 1).padStart(2, "0")} · {project.category}
                    </span>
                    <span className="glass-chip absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-display text-[0.75rem] font-bold tracking-[0.04em] text-navy transition-all duration-300 group-hover:bg-sky group-hover:text-navy">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Enlarge
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-display text-[0.78rem] font-bold tracking-[0.1em] text-sky-deep uppercase">
                    {project.customer}
                  </p>
                  <h3 className="mt-1.5 text-[1.16rem] leading-snug">{project.product}</h3>
                  <p className="mt-2 flex-1 text-[0.94rem] leading-relaxed text-ink">
                    {project.description}
                  </p>
                  <p className="mt-3 text-[0.8rem] text-steel">
                    Photograph: Desmi company profile
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {activeProject && activeIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              className="relative flex max-h-full w-full max-w-5xl flex-col overflow-y-auto rounded-lg bg-pearl text-navy shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-4 py-3.5 sm:px-6">
                <div>
                  <p className="font-display text-[0.78rem] font-bold tracking-[0.1em] text-sky-deep uppercase">
                    {activeProject.category}
                  </p>
                  <h2
                    id="project-dialog-title"
                    className="mt-1 text-[1.1rem] leading-tight text-navy sm:text-[1.3rem]"
                  >
                    {activeProject.product}
                  </h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  className="glass-chip inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-navy transition-all hover:bg-sky hover:text-navy"
                  aria-label="Close project image"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[46vh] min-h-[240px] w-full bg-gradient-to-b from-white to-mist sm:h-[52vh]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="max-w-xl">
                  <p className="font-display text-[0.78rem] font-bold tracking-[0.1em] text-sky-deep uppercase">
                    {activeProject.customer}
                  </p>
                  <p className="mt-1.5 text-[0.94rem] leading-relaxed text-ink">
                    {activeProject.description}
                  </p>
                  <p className="mt-2 text-[0.8rem] text-steel">
                    Photograph from the Desmi company profile. Further project photography is
                    available from our team on request.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="glass-chip inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy transition-all hover:bg-sky hover:text-navy"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[4.5rem] text-center font-display text-[0.78rem] tracking-[0.1em] text-ink/70">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="glass-chip inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy transition-all hover:bg-sky hover:text-navy"
                    aria-label="Next project"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
