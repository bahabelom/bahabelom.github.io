// Renders the Open Graph / Twitter card image to src/app/opengraph-image.png (1200×630).
// A static PNG (not a route) so static hosts serve it with the right content type.
// Run after changing the name or headline:  node scripts/generate-og.mjs
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import { writeFile } from "node:fs/promises";

// Mirrors src/lib/tokens.ts (dark theme) and src/content/profile.ts.
const t = { ink: "#eef2f8", slate: "#9aa6ba", paper: "#070b14", night: "#070b14" };
const gradient = "linear-gradient(100deg, #2dd4bf 0%, #38bdf8 50%, #818cf8 100%)";

const mark = h(
  "svg",
  { width: 64, height: 64, viewBox: "0 0 32 32" },
  h("defs", null, h("linearGradient", { id: "g", x1: 0, y1: 0, x2: 1, y2: 1 }, h("stop", { offset: "0", stopColor: "#2dd4bf" }), h("stop", { offset: "0.55", stopColor: "#38bdf8" }), h("stop", { offset: "1", stopColor: "#818cf8" }))),
  h("rect", { width: 32, height: 32, rx: 8, fill: "url(#g)" }),
  h("g", { fill: "none", stroke: t.night, strokeLinecap: "round" },
    h("path", { d: "M9.5 6V18", strokeWidth: 3 }),
    h("circle", { cx: 14.5, cy: 18, r: 5, strokeWidth: 3 }),
    h("path", { d: "M20.6 12.4A7.5 7.5 0 0 1 20.6 23.6", strokeWidth: 2.25, opacity: 0.8 }),
    h("path", { d: "M23.9 9.4A11.5 11.5 0 0 1 23.9 26.6", strokeWidth: 2.25, opacity: 0.45 })),
);

const tree = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: 80,
      background: `radial-gradient(700px 420px at 8% 0%, rgba(45,212,191,0.22), transparent 70%), radial-gradient(640px 400px at 100% 10%, rgba(129,140,248,0.24), transparent 70%), ${t.paper}`,
      color: t.ink,
    },
  },
  h("div", { style: { display: "flex", alignItems: "center", gap: 20 } }, mark, h("div", { style: { fontSize: 28, color: t.slate } }, "Portfolio")),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column" } },
    h("div", { style: { fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 } }, "Bahabelom Gebremedhn Hailu"),
    h("div", { style: { fontSize: 40, marginTop: 20, backgroundImage: gradient, backgroundClip: "text", color: "transparent" } }, "Software Engineer · Speech & Language Technology"),
    h("div", { style: { fontSize: 28, marginTop: 28, color: t.slate } }, "ASR · TTS · Machine translation · Live captioning · Enterprise platforms"),
  ),
  h(
    "div",
    { style: { display: "flex", justifyContent: "space-between", fontSize: 24, color: t.slate } },
    h("span", null, "Addis Ababa, Ethiopia · Remote"),
    h("span", null, "Software Engineer at Lesan AI"),
  ),
);

const res = new ImageResponse(tree, { width: 1200, height: 630 });
await writeFile("src/app/opengraph-image.png", Buffer.from(await res.arrayBuffer()));
console.log("✓ src/app/opengraph-image.png");
