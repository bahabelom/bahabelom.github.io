/**
 * Hex mirror of the design tokens for places CSS variables can't reach:
 * <meta name="theme-color">, the generated Open Graph image, and icon generation.
 * Must stay in sync with the :root / .dark values in src/app/globals.css.
 */
export const tokens = {
  light: { ink: "#0f172a", slate: "#475569", paper: "#f7f8fb", surface: "#ffffff", border: "#e2e8f0", accent: "#0f766e", accent2: "#0369a1", accent3: "#4f46e5", accentInk: "#0f766e" },
  dark: { ink: "#eef2f8", slate: "#9aa6ba", paper: "#070b14", surface: "#0d1424", border: "#1c2740", accent: "#2dd4bf", accent2: "#38bdf8", accent3: "#818cf8", accentInk: "#2dd4bf" },
} as const;

/**
 * Brand mark on a 32×32 grid: a lowercase "b" (for Bahabelom) sending out two sound waves,
 * for speech and language technology. Strokes only, no font dependency.
 */
export const mark = {
  stem: "M9.5 6V18",
  bowl: { cx: 14.5, cy: 18, r: 5 },
  waves: [
    { d: "M20.6 12.4A7.5 7.5 0 0 1 20.6 23.6", opacity: 0.8 },
    { d: "M23.9 9.4A11.5 11.5 0 0 1 23.9 26.6", opacity: 0.45 },
  ],
  stroke: 3,
  waveStroke: 2.25,
} as const;
