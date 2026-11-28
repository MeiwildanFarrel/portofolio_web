"use client";

import { RotateCcw } from "lucide-react";

/**
 * Small footer control that replays the farrel-ai boot splash.
 * Optional craft flourish — never blocks the main flow.
 */
export default function ReplayIntro() {
  function replay() {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    window.dispatchEvent(new Event("farrel:splash-replay"));
  }

  return (
    <button
      type="button"
      onClick={replay}
      title="Replay the boot intro"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-signal"
    >
      <RotateCcw className="h-3 w-3" />
      replay intro
    </button>
  );
}
