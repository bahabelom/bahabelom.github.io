import { education, experience, person, skills } from "@/content/profile";
import { site } from "@/lib/site";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { Hero } from "@/sections/Hero";
import { Research } from "@/sections/Research";
import { Skills } from "@/sections/Skills";
import { Work } from "@/sections/Work";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: "Bahabelom Gebremedhn",
  jobTitle: person.role,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/profile-320.webp`,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsLanguage: ["ti", "am", "en"],
  knowsAbout: skills.flatMap((s) => s.items).slice(0, 20),
  sameAs: [person.links.github, person.links.linkedin, person.links.portfolio],
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div id="top" />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Research />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
