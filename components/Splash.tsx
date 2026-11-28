"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ─────────────────────────────────────────────────────────────
// Opening splash (~2s): the name rises out of a mask while a counter runs
// 000 → 100, then the screen splits into vertical columns that lift away —
// ink first, then a trailing signal-orange strip — revealing the page.
// Shows once per session, any input skips it, reduced motion skips it.
// Coordination with Hero: sets window.__farrelSplashDone and fires
// "farrel:splash-done" as the columns start to lift, so the hero's
// response stream begins exactly as it is revealed.
// ─────────────────────────────────────────────────────────────

declare global {
  interface Window {
    __farrelSplashDone?: boolean;
  }
}

const KEY = "farrel-splash-seen";
const COUNT_MS = 1150; // counter 000 → 100
const HOLD_MS = 180; // beat on "100" before the columns lift
const COLS = 5;
const EASE = [0.76, 0, 0.24, 1] as const;
const FIRST = "Meiwildan";
const LAST = "Farrel";

function markDone() {
  if (typeof window === "undefined") return;
  window.__farrelSplashDone = true;
  window.dispatchEvent(new Event("farrel:splash-done"));
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Splash() {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0); // bumps on replay to restart the counter

  // First visit of the session: show; otherwise mark done immediately.
  // - reduced motion → skip entirely
  // - tab opened in background → skip (flag not burned, a later visit gets it)
  const initRef = useRef(false);
  useEffect(() => {
    if (initRef.current) return; // dev strict-mode double-invoke guard
    initRef.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem(KEY) || document.visibilityState === "hidden") {
      markDone();
      return;
    }
    sessionStorage.setItem(KEY, "1");
    setActive(true);
  }, []);

  // Replay hook (footer button dispatches this event).
  useEffect(() => {
    function onReplay() {
      setCount(0);
      setRun((r) => r + 1);
      setActive(true);
    }
    window.addEventListener("farrel:splash-replay", onReplay);
    return () => window.removeEventListener("farrel:splash-replay", onReplay);
  }, []);

  // Counter, then lift.
  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(100);
      const t = setTimeout(() => {
        markDone();
        setActive(false);
      }, 500);
      return () => clearTimeout(t);
    }

    let raf = 0;
    let hold: ReturnType<typeof setTimeout>;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      setCount(Math.round(easeInOutCubic(t) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        hold = setTimeout(() => {
          markDone();
          setActive(false);
        }, HOLD_MS);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hold);
    };
  }, [active, run]);

  // Any interaction skips instantly.
  useEffect(() => {
    if (!active) return;
    function skip() {
      markDone();
      setActive(false);
    }
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, [active]);

  const colStyle = (i: number) => ({
    left: `${(i * 100) / COLS}%`,
    width: `calc(${100 / COLS}% + 1px)`, // +1px hides seams between columns
  });

  return (
    <AnimatePresence>
      {active && (
        <motion.div key={`splash-${run}`} data-splash className="fixed inset-0 z-[100]" aria-hidden="true">
          {/* Trailing orange strip (lifts just after the ink columns) */}
          {Array.from({ length: COLS }).map((_, i) => (
            <motion.div
              key={`o${i}`}
              className="absolute top-0 h-full bg-signal"
              style={colStyle(i)}
              initial={{ y: "0%" }}
              exit={{ y: "-100%", transition: { duration: 0.75, ease: EASE, delay: 0.12 + i * 0.055 } }}
            />
          ))}
          {/* Ink columns */}
          {Array.from({ length: COLS }).map((_, i) => (
            <motion.div
              key={`k${i}`}
              className="absolute top-0 h-full bg-ink"
              style={colStyle(i)}
              initial={{ y: "0%" }}
              exit={{ y: "-100%", transition: { duration: 0.7, ease: EASE, delay: i * 0.055 } }}
            />
          ))}

          {/* Content */}
          <motion.div
            className="absolute inset-0 flex flex-col justify-between p-4 sm:p-8"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
              <span>Portfolio — {new Date().getFullYear()}</span>
              <span className="hidden sm:inline">Central Java, ID</span>
            </div>

            <div className="mx-auto text-center">
              <div className="font-display text-[clamp(3rem,12vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-bone">
                <span className="flex justify-center overflow-hidden pb-[0.08em]">
                  {FIRST.split("").map((ch, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.05 + i * 0.035 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
                <span className="block overflow-hidden">
                  <motion.em
                    className="inline-block pr-[0.1em] font-serif font-normal italic tracking-normal text-signal"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
                  >
                    {LAST}
                  </motion.em>
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between">
                <span className="font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em] text-bone tabular-nums">
                  {String(count).padStart(3, "0")}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ash">
                  {count < 100 ? "Loading" : "Ready"}
                </span>
              </div>
              <div className="mt-4 h-px w-full bg-line">
                <div className="h-full origin-left bg-signal" style={{ transform: `scaleX(${count / 100})` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
