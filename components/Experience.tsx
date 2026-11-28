"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { WORK_EXPERIENCE, ORG_EXPERIENCE, type ExperienceItem } from "@/lib/data";

/** Vertical rule that draws itself as the timeline scrolls through view. */
function Timeline({ title, items }: { title: string; items: ExperienceItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div>
      <h3 className="label mb-8">{title}</h3>
      <div ref={ref} className="relative pl-8">
        <span className="absolute left-[3px] top-1 bottom-1 w-px bg-line" aria-hidden />
        <motion.span
          className="absolute left-[3px] top-1 bottom-1 w-px origin-top bg-signal"
          style={{ scaleY: reduce ? 1 : scaleY }}
          aria-hidden
        />
        <ol className="space-y-12">
          {items.map((item, i) => (
            <li key={item.role + item.org} className="relative">
              <span className="absolute -left-8 top-2 h-[7px] w-[7px] bg-signal" aria-hidden />
              <Reveal delay={i * 0.06}>
                <p className="label">{item.period}</p>
                <h4 className="mt-2 font-display text-2xl font-medium leading-tight text-bone">{item.role}</h4>
                <p className="mt-1 font-serif text-lg italic text-ash">{item.org}</p>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ash">{item.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-ink py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader
          number="05"
          label="experience"
          title="Where I've *worked*"
          subtitle="Professional and organizational roles that shaped how I build and collaborate."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <Timeline title="Work" items={WORK_EXPERIENCE} />
          <Timeline title="Organizational" items={ORG_EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
