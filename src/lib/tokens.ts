/**
 * Hex mirror of the design tokens for places CSS variables can't reach:
 * <meta name="theme-color">, the generated Open Graph image, and icon generation.
 * Must stay in sync with the :root / .dark values in src/app/globals.css.
 */
export const tokens = {
  light: { ink: "#0b1220", slate: "#475569", paper: "#f8f7f4", surface: "#ffffff", border: "#e5e7eb", accent: "#0ea5a4", accentInk: "#0b7a79" },
  dark: { ink: "#e6e9ef", slate: "#94a3b8", paper: "#0b1220", surface: "#111a2c", border: "#1e293b", accent: "#2dd4bf", accentInk: "#2dd4bf" },
} as const;

/** Brand mark geometry (a waveform in a rounded square), on a 32×32 grid. */
export const markBars = [
  { x: 5.5, h: 8 },
  { x: 10.5, h: 14 },
  { x: 15.5, h: 20 },
  { x: 20.5, h: 12 },
  { x: 25.5, h: 6 },
] as const;
