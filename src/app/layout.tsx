import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Ethiopic, Space_Grotesk } from "next/font/google";
import { person } from "@/content/profile";
import { site } from "@/lib/site";
import { tokens } from "@/lib/tokens";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Ge'ez script for the Amharic/Tigrinya caption demo in the hero. Not preloaded: only that card uses it.
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["500"],
  variable: "--font-ethiopic",
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${person.name}` },
  description: site.description,
  applicationName: site.shortTitle,
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  keywords: [
    "Bahabelom Gebremedhn",
    "Software Engineer",
    "Ethiopia",
    "Addis Ababa",
    "Speech recognition",
    "ASR",
    "TTS",
    "Machine translation",
    "Amharic",
    "Tigrinya",
    "Next.js",
    "NestJS",
    "React",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.shortTitle,
    title: site.title,
    description: site.description,
    locale: "en_US",
    firstName: "Bahabelom",
    lastName: "Gebremedhn Hailu",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: tokens.dark.paper,
  colorScheme: "dark light",
};

// Runs before first paint: marks JS as available and applies a saved light-theme choice (dark is the default; the printable /resume is always light). No flash.
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(localStorage.getItem('theme')==='light'||location.pathname.indexOf('/resume')===0){d.classList.remove('dark')}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${display.variable} ${sans.variable} ${mono.variable} ${ethiopic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
