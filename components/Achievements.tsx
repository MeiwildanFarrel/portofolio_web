"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import SectionHeader from "@/components/SectionHeader";
import { ACHIEVEMENTS } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Achievements() {
  const reduce = useReducedMotionSafe();

  return (
    <section id="achievements" className="bg-ink py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader
          number="03"
          label="achievements"
          title="On the *record*"
          subtitle="Awards and recognition from national and international competitions and conferences."
        />

        <ol className="mt-16">
          {ACHIEVEMENTS.map((item, i) => {
            const isGold = item.icon === "gold";
            return (
              <motion.li
                key={item.title}
                className="group relative"
                initial={reduce ? false : "hidden"}
                whileInView="shown"
                viewport={{ once: true, margin: "-60px" }}
              >
                {/* Rule draws across before the row settles in */}
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-line"
                  variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
                />
                <motion.div
                  className="grid gap-3 py-8 transition-colors duration-300 sm:grid-cols-[8rem_1fr_auto] sm:gap-8 sm:py-10"
                  variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                >
                  <span className="label pt-2">{item.date}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-tight text-bone transition-transform duration-300 group-hover:translate-x-2">
                      {item.title}
                      {isGold && (
                        <span className="ml-3 align-middle font-serif text-xl italic text-signal">gold</span>
                      )}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ash">{item.detail}</p>
                    <p className="mt-2 font-mono text-xs text-ash/80">{item.location}</p>
                  </div>
                  <span
                    className={`label h-fit self-start border px-2.5 py-1 text-[11px] ${
                      item.scope === "International" ? "border-signal/60 text-signal" : "border-line text-ash"
                    }`}
                  >
                    {item.scope}
                  </span>
                </motion.div>
              </motion.li>
            );
          })}
        </ol>
        <div className="h-px bg-line" />
      </div>
    </section>
  );
}
