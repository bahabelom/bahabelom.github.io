"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { person } from "@/content/profile";
import { Button } from "./Button";
import { Close, Download, Menu } from "./Icons";
import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-colors ${
        scrolled || open ? "border-border" : "border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 w-full max-w-content items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="mr-auto flex items-center gap-3 rounded-card" aria-label={`${person.name}, back to top`}>
          <LogoMark size={32} />
          <span className="hidden font-display text-step-0 font-semibold text-ink sm:block">{person.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-step--1 font-medium transition-colors hover:text-ink ${
                  active === item.href ? "bg-subtle text-ink" : "text-slate"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href={site.resumePath} variant="secondary" size="sm" download>
            <Download width={16} height={16} />
            Resume
          </Button>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink hover:bg-subtle lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-border bg-paper lg:hidden">
        <ul className="mx-auto flex max-w-content flex-col px-5 py-4 sm:px-8">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-card px-3 py-3 text-step-0 font-medium text-ink hover:bg-subtle"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
