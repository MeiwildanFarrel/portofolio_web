"use client";

import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ScrollWords from "@/components/ScrollWords";
import { PROFILE, PROJECTS } from "@/lib/data";

const STATS = [
  { value: "3.95", label: "GPA out of 4.00" },
  { value: "01", label: "International gold medal" },
  { value: String(PROJECTS.length).padStart(2, "0"), label: "Projects shipped or designed" },
  { value: "03", label: "Registered copyrights" },
];

export default function About() {
  return (
    <section id="about" className="bg-ink py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader number="01" label="about" title="Ideas into *working* products." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <ScrollWords
              className="font-display text-[clamp(1.5rem,3vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] text-bone"
              text="I'm an Information Systems undergraduate who builds web applications and wires AI into them. I like taking a messy idea, giving it structure, and shipping something people actually use."
            />
            <Reveal className="mt-8 max-w-xl text-base leading-relaxed text-ash">
              <p>
                My goal is to lead AI and web projects from concept to delivery, bridging technical execution and
                product vision.
              </p>
            </Reveal>
          </div>

          <Reveal className="self-end">
            <dl className="space-y-4 border-t border-line pt-6 font-mono text-sm">
              <div className="flex justify-between gap-6">
                <dt className="text-ash">Study</dt>
                <dd className="text-right text-bone">{PROFILE.university}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-ash">Period</dt>
                <dd className="text-right text-bone">{PROFILE.universityPeriod}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-ash">Scholarship</dt>
                <dd className="text-right text-bone">{PROFILE.scholarship}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`flex flex-col-reverse border-b border-line py-8 pr-4 lg:border-b-0 ${i % 2 === 1 ? "pl-6 lg:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:pl-8" : ""
              } ${i % 2 === 1 ? "border-l" : ""}`}
            >
              <dt className="mt-3 text-sm text-ash">{s.label}</dt>
              <dd className="font-display text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em] text-bone">
                {s.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
