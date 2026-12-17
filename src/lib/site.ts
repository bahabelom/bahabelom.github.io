import { person } from "@/content/profile";

/**
 * Canonical site URL used for metadata, sitemap and JSON-LD.
 * TODO: set NEXT_PUBLIC_SITE_URL if you serve the site from another domain
 * (e.g. https://bahabelom.vercel.app or a custom domain).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bahabelom.github.io").replace(/\/$/, "");

export const site = {
  url: siteUrl,
  title: `${person.name} · ${person.headline}`,
  shortTitle: `${person.shortName} · Software Engineer`,
  description:
    "Software engineer and team lead in Addis Ababa building speech and language technology for Ethiopian languages (ASR, TTS, machine translation, live captioning) and enterprise platforms with React, Next.js and NestJS.",
  resumePath: "/resume.pdf",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
