"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { EMAIL, PHONE, GITHUB_URL, LINKEDIN_URL } from "@/lib/data";

const field =
  "w-full border-b border-line bg-transparent py-3 text-base text-bone outline-none transition-colors placeholder:text-ash/50 focus:border-signal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const subject = `Project Inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <section id="contact" className="bg-ink-2 py-28 sm:py-36">
      <div className="container-x">
        <SectionHeader
          number="06"
          label="contact"
          title="Let's build *something*."
          subtitle="Open to collaborations, opportunities, and conversations about AI and web development."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="label">Email</p>
            <a
              href={`mailto:${EMAIL}`}
              className="link-draw mt-3 inline-block break-all font-display text-[clamp(1.6rem,3.6vw,2.8rem)] font-medium leading-tight text-bone hover:text-signal"
            >
              {EMAIL}
            </a>

            <dl className="mt-12 space-y-4 border-t border-line pt-6 text-base">
              <div className="flex justify-between gap-6">
                <dt className="label pt-1">Phone</dt>
                <dd>
                  <a href={`tel:${PHONE.replace(/[\s-]/g, "")}`} className="link-draw text-bone">
                    {PHONE}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="label pt-1">GitHub</dt>
                <dd>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 text-bone">
                    MeiwildanFarrel <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="label pt-1">LinkedIn</dt>
                <dd>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1 text-bone">
                    meiwildan-muhammad-farrel <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your project or opportunity…"
                  className={`${field} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden />
                    Opening your mail app…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
