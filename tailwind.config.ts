import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

// Palette: warm near-black "ink", bone text, one signal-orange accent.
// Legacy names (primary/secondary/card/accent.*) are kept as aliases so
// older class names still land on the new palette.
const ink = "#0f0e0c";
const ink2 = "#151411";
const ink3 = "#1c1b17";
const bone = "#ece8e1";
const ash = "#9a958b";
const signal = "#ff6b35";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: ink, 2: ink2, 3: ink3 },
        bone,
        ash,
        signal,
        line: "rgba(236,232,225,0.12)",

        primary: ink,
        secondary: ink2,
        card: ink3,
        muted: ash,
        foreground: bone,
        accent: {
          blue: signal,
          teal: signal,
          amber: signal,
          purple: signal,
          emerald: signal,
        },
        terminal: {
          bg: ink2,
          green: "#8bd17c",
          prompt: signal,
          text: bone,
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
        display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-serif)", ...defaultTheme.fontFamily.serif],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
export default config;
