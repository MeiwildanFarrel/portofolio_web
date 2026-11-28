"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface SectionHeaderProps {
  number: string;
  label: string;
  /** Wrap a word in *asterisks* to set it in the serif italic accent. */
  title: string;
  subtitle?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** "Let's build *something*" → [["Let's build ", false], ["something", true]] */
function parseTitle(title: string) {
  return title.split(/(\*[^*]+\*)/).filter(Boolean).map((part) =>
    part.startsWith("*") ? { text: part.slice(1, -1), em: true } : { text: part, em: false },
  );
}

export default function SectionHeader({ number, label, title, subtitle }: SectionHeaderProps) {
  const reduce = useReducedMotionSafe();
  const parts = parseTitle(title);

  return (
    <div className="relative">
      {/* Index rule: (02) ──────────── projects */}
      <div className="flex items-center gap-4">
        <span className="label text-signal">({number})</span>
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-left bg-line"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: EASE }}
        />
        <span className="label">{label}</span>
      </div>

      {/* Title slides up out of a mask */}
      <h2 className="mt-8 overflow-hidden pb-2 font-display text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] text-bone">
        <motion.span
          className="block"
          initial={reduce ? false : { y: "105%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {parts.map((p, i) =>
            p.em ? (
              <em key={i} className="font-serif font-normal italic tracking-normal text-signal">
                {p.text}
              </em>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </motion.span>
      </h2>

      {subtitle && (
        <motion.p
          className="mt-5 max-w-xl text-base leading-relaxed text-ash sm:text-lg"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
