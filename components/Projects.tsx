"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { ArrowUpRight, Lock } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { PROJECTS, type Project } from "@/lib/data";

const EASE = [0.76, 0, 0.24, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Scroll-driven project index.
 * Desktop: the screenshot frame is pinned on the left; as each project's text
 * passes the middle of the viewport, its screenshot wipes up over the previous
 * one (scrolling back up wipes it away again). Mobile: plain stacked entries.
 */
export default function Projects() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotionSafe();

  return (
    <section id="projects" className="bg-ink-2 py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader
          number="02"
          label="projects"
          title="Selected *work*"
          subtitle="Full-stack platforms, AI features, and product design, from research to production."
        />

        <div className="mt-16 lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* Pinned frame (desktop only) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 flex h-[calc(100vh-8rem)] flex-col justify-center">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-ink-3">
                {PROJECTS.map((p, i) => (
                  <motion.div
                    key={p.name}
                    className="absolute inset-0"
                    style={{ zIndex: i }}
                    initial={false}
                    animate={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                    transition={{ duration: reduce ? 0 : 0.85, ease: EASE }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      initial={false}
                      animate={{ scale: i === active ? 1 : 1.08 }}
                      transition={{ duration: reduce ? 0 : 1.1, ease: EASE }}
                    >
                      <Shot project={p} sizes="(min-width: 1024px) 55vw, 1px" />
                    </motion.div>
                  </motion.div>
                ))}
                {PROJECTS[active].imageNote && (
                  <span className="label absolute bottom-3 left-3 z-[50] bg-ink/80 px-2 py-1 text-[10px] text-bone">
                    {PROJECTS[active].imageNote}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-line pt-4">
                <div className="flex items-baseline gap-2 font-mono text-sm">
                  <span className="relative inline-block h-[1.2em] w-[2ch] overflow-hidden text-signal">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={active}
                        className="absolute inset-0"
                        initial={reduce ? false : { y: "100%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        {pad(active + 1)}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="text-ash">/ {pad(PROJECTS.length)}</span>
                </div>
                <span className="label truncate">{PROJECTS[active].year} · {PROJECTS[active].role}</span>
              </div>
            </div>
          </div>

          {/* Entries */}
          <ol className="space-y-24 lg:space-y-0">
            {PROJECTS.map((p, i) => (
              <Entry key={p.name} project={p} index={i} isActive={i === active} onActive={() => setActive(i)} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Shot({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-ink-3">
        <span className="font-display text-5xl font-semibold text-ash">{project.name}</span>
      </div>
    );
  }
  return (
    <Image
      src={project.image}
      alt={`Screenshot of ${project.fullName}`}
      fill
      sizes={sizes}
      className="object-cover object-top"
    />
  );
}

function Entry({
  project: p,
  index,
  isActive,
  onActive,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  onActive: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // "Active" = this entry crosses the horizontal middle of the viewport.
  const inMiddle = useInView(ref, { margin: "-50% 0px -50% 0px" });
  useEffect(() => {
    if (inMiddle) onActive();
  }, [inMiddle, onActive]);

  return (
    <li
      ref={ref}
      className={`transition-opacity duration-500 lg:flex lg:min-h-[78vh] lg:items-center ${
        isActive ? "lg:opacity-100" : "lg:opacity-30"
      }`}
    >
      <article className="w-full">
        {/* Mobile screenshot */}
        <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-line bg-ink-3 lg:hidden">
          <Shot project={p} sizes="100vw" />
          {p.imageNote && (
            <span className="label absolute bottom-2 left-2 bg-ink/80 px-2 py-1 text-[10px] text-bone">{p.imageNote}</span>
          )}
        </div>

        <p className="label">
          <span className="text-signal">{pad(index + 1)}</span> — {p.year}
        </p>
        <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1] text-bone">
          {p.name}
        </h3>
        <p className="mt-3 text-sm text-ash">{p.fullName.split("–")[1]?.trim() ?? p.fullName}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="text-bone">{p.role}</span>
          {p.privateRepo && (
            <span className="inline-flex items-center gap-1.5 text-ash" title="Source code private — institutional/client policy">
              <Lock className="h-3.5 w-3.5" aria-hidden />
              Private repo
            </span>
          )}
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex items-center gap-1 py-1 text-signal"
            >
              Visit site <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
          {p.github && !p.privateRepo && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex items-center gap-1 py-1 text-signal"
            >
              Source <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-bone/75">{p.description}</p>

        {p.achievement && (
          <p className="mt-6 flex max-w-xl gap-2 border-l-2 border-signal pl-3 text-sm text-bone">
            {p.achievement}
          </p>
        )}

        <ul className="mt-6 flex flex-wrap gap-x-1 font-mono text-xs text-ash" aria-label="Tech stack">
          {p.stack.map((t, i) => (
            <li key={t}>
              {t}
              {i < p.stack.length - 1 && <span className="px-1.5 text-line">/</span>}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}
