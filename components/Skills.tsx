"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { SKILLS } from "@/lib/data";

const BAND_A = ["Laravel", "Next.js", "TypeScript", "Python", "RAG", "Supabase", "MySQL"];
const BAND_B = ["Figma", "UI/UX", "LLM APIs", "Vector DB", "Node.js", "PHP", "Research"];

/** Oversized words that slide sideways with the scroll (opposite directions). */
function Band({ words, from, to, outline }: { words: string[]; from: string; to: string; outline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [from, to]);
  const line = [...words, ...words].join("  ·  ");

  return (
    <div ref={ref} className="overflow-hidden" aria-hidden>
      <motion.p
        style={{ x }}
        className={`whitespace-nowrap font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-[1.05] tracking-[-0.04em] ${
          outline ? "text-outline" : "text-bone"
        }`}
      >
        {line}
      </motion.p>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden bg-ink-2 py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader
          number="04"
          label="skills"
          title="The *toolkit*"
          subtitle="What I use to design, build, and ship."
        />
      </div>

      <div className="my-16 sm:my-20">
        <Band words={BAND_A} from="0%" to="-35%" />
        <Band words={BAND_B} from="-35%" to="0%" outline />
      </div>

      <div className="container-x">
        <dl className="border-t border-line">
          {SKILLS.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.05}>
              <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="label pt-1">{group.category}</dt>
                <dd className="text-lg leading-relaxed text-bone sm:text-xl">
                  {group.items.map((item, j) => (
                    <span key={item}>
                      {item}
                      {j < group.items.length - 1 && <span className="px-2 text-ash/50">/</span>}
                    </span>
                  ))}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
