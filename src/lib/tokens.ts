/**
 * Hex mirror of the design tokens for places CSS variables can't reach:
 * <meta name="theme-color">, the generated Open Graph image, and icon generation.
 * Must stay in sync with the :root / .dark values in src/app/globals.css.
 */
export const tokens = {
  light: { ink: "#0f172a", slate: "#475569", paper: "#f7f8fb", surface: "#ffffff", border: "#e2e8f0", accent: "#0f766e", accent2: "#0369a1", accent3: "#4f46e5", accentInk: "#0f766e" },
  dark: { ink: "#eef2f8", slate: "#9aa6ba", paper: "#070b14", surface: "#0d1424", border: "#1c2740", accent: "#2dd4bf", accent2: "#38bdf8", accent3: "#818cf8", accentInk: "#2dd4bf" },
} as const;

/** Brand mark geometry (a waveform in a rounded square), on a 32×32 grid. */
export const markBars = [
  { x: 5.5, h: 8 },
  { x: 10.5, h: 14 },
  { x: 15.5, h: 20 },
  { x: 20.5, h: 12 },
  { x: 25.5, h: 6 },
] as const;
