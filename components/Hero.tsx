"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/data";

// The AI response, streamed word by word. Each block becomes one line/paragraph.
const RESPONSE: { el: "h1" | "p"; text: string; className: string }[] = [
  {
    el: "h1",
    text: "Hi. I'm Meiwildan Muhammad Farrel.",
    className: "font-display text-2xl font-semibold leading-tight text-bone sm:text-3xl",
  },
  {
    el: "p",
    text: "Full-stack Developer · AI Integrator",
    className: "mt-2 font-serif text-lg italic text-signal",
  },
  {
    el: "p",
    text: "I build robust full-stack web applications and integrate intelligent AI features from smart automated systems to adaptive RAG pipelines. Currently based in Central Java, Indonesia.",
    className: "mt-4 text-[15px] leading-relaxed text-ash",
  },
  {
    el: "p",
    text: "▸ Open to opportunities",
    className: "mt-5 font-mono text-xs text-bone/80",
  },
  {
    el: "p",
    text: "▸ github.com/MeiwildanFarrel",
    className: "mt-1.5 font-mono text-xs text-bone/80",
  },
];

const PER_WORD = 0.06; // seconds between words

type Phase = "streaming" | "progress" | "complete";

export default function Hero() {
  const reduce = useReducedMotionSafe();

  // Scroll-out: panel drifts up & dims, photo lags behind, giant name slides.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const panelY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90]);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.15]);
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const nameX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-18%"]);

  // Pre-compute word arrays and a global running index for the stagger.
  const blocks = useMemo(() => {
    let offset = 0;
    return RESPONSE.map((b) => {
      const words = b.text.split(" ");
      const start = offset;
      offset += words.length;
      return { ...b, words, start };
    });
  }, []);
  const totalWords = useMemo(
    () => blocks.reduce((n, b) => n + b.words.length, 0),
    [blocks],
  );

  const per = reduce ? 0 : PER_WORD;
  const [phase, setPhase] = useState<Phase>(reduce ? "complete" : "streaming");
  // Reduced-motion preference is only known after mount → jump to the end state.
  useEffect(() => {
    if (reduce) setPhase("complete");
  }, [reduce]);

  // Wait for the splash "boot" to finish before streaming the response,
  // so splash → hero reads as one continuous farrel-ai narrative.
  // Falls back after 4s in case the splash never reports in.
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (window.__farrelSplashDone) {
      setStarted(true);
      return;
    }
    const go = () => setStarted(true);
    window.addEventListener("farrel:splash-done", go);
    const t = setTimeout(go, 4000);
    return () => {
      window.removeEventListener("farrel:splash-done", go);
      clearTimeout(t);
    };
  }, []);

  // After streaming finishes, run the progress bar.
  useEffect(() => {
    if (reduce || !started) return;
    const streamMs = (totalWords * per + 0.5) * 1000;
    const t = setTimeout(() => setPhase("progress"), streamMs);
    return () => clearTimeout(t);
  }, [reduce, started, totalWords, per]);

  // Mark complete once the progress bar has filled (~3s).
  useEffect(() => {
    if (phase !== "progress") return;
    const t = setTimeout(() => setPhase("complete"), 3000);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-44 pt-28 lg:pb-48"
    >
      {/* Giant outlined name along the bottom edge */}
      <motion.p
        aria-hidden
        style={{ x: nameX }}
        className="text-outline pointer-events-none absolute -bottom-[0.18em] left-0 select-none whitespace-nowrap font-display text-[clamp(4.5rem,13vw,12rem)] font-bold leading-none tracking-[-0.05em]"
      >
        Meiwildan Farrel — Meiwildan Farrel
      </motion.p>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ---------- AI inference panel (left, ~55%) ---------- */}
        <motion.div className="order-2 lg:order-1" style={{ y: panelY, opacity: panelOpacity }}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="overflow-hidden border border-line bg-ink-2">
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-ash">
              <span>farrel-ai · v1.0</span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-terminal-green" />
                online
              </span>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 flex flex-col gap-5">
              {/* User Prompt */}
              <div className="flex w-full flex-col items-end">
                <span className="label mb-1.5 px-1 text-[10px]">
                  User
                </span>
                <div className="max-w-[85%] border border-line bg-bone/[0.06] px-4 py-3 text-sm text-bone">
                  Introduce me to this developer.
                </div>
              </div>

              {/* AI Response */}
              <div className="flex w-full flex-col items-start mt-2">
                <span className="label mb-1.5 px-1 text-[10px] text-signal">
                  farrel-ai
                </span>
                <div className="w-full border-l-2 border-signal py-1 pl-4 sm:pl-5">
                  <div className="flex flex-col">
                    {blocks.map((b, bi) => {
                      const Tag = b.el === "h1" ? "h1" : "p";
                      return (
                        <Tag key={bi} className={b.className}>
                          {b.words.map((word, wi) => {
                            const gi = b.start + wi;
                            return (
                              <motion.span
                                key={wi}
                                initial={reduce ? false : { opacity: 0, y: 3 }}
                                animate={
                                  reduce || started
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 3 }
                                }
                                transition={{
                                  delay: started ? gi * per : 0,
                                  duration: 0.25,
                                }}
                              >
                                {word}{" "}
                              </motion.span>
                            );
                          })}
                        </Tag>
                      );
                    })}
                  </div>

                  {/* Progress bar */}
                  {phase !== "streaming" && (
                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-px flex-1 overflow-hidden bg-line">
                        <motion.div
                          className="h-full bg-signal"
                          initial={{ width: reduce ? "100%" : 0 }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: reduce ? 0 : 3,
                            ease: "easeInOut",
                          }}
                        />
                      </div>
                      <span className="shrink-0 font-mono text-xs text-signal">
                        {phase === "complete" ? "complete ✓" : "generating…"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* CTAs below the panel, left-aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              onClick={(e) => {
                const t = document.querySelector("#projects");
                if (t && window.lenis) {
                  e.preventDefault();
                  window.lenis.scrollTo(t as HTMLElement, { offset: -64 });
                }
              }}
              className="group inline-flex min-h-[48px] items-center gap-3 bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            {/* TODO: replace CV_URL in lib/data.ts with the real PDF path */}

            <div className="flex items-center gap-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-bone"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-bone"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
        </motion.div>

        {/* ---------- Photo (right, ~45%) ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
          style={{ y: photoY }}
        >
          {/* Real photo, melting into the page (no border / no crop) */}
          <div className="relative h-[340px] w-[280px] max-w-full sm:h-[480px] sm:w-[380px]">
            <Image
              src="/Foto/Foto-Farrel.png"
              alt="Meiwildan Muhammad Farrel"
              fill
              priority
              sizes="(min-width: 640px) 380px, 280px"
              className="object-cover"
              style={{ objectPosition: "top center" }}
            />

            {/* Layer 1 — bottom fade into page background */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[55%]"
              style={{
                background:
                  "linear-gradient(to top, var(--bg-primary) 0%, var(--bg-primary) 20%, rgba(15,14,12,0.85) 45%, transparent 100%)",
              }}
            />

            {/* Layer 2 — left edge fade into left column */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 top-0 w-[40%]"
              style={{
                background:
                  "linear-gradient(to right, var(--bg-primary) 0%, transparent 100%)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
