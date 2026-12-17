import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-200 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-brand text-on-accent shadow-glow hover:brightness-110",
  secondary: "border border-border-strong bg-surface/60 text-ink backdrop-blur-sm hover:border-slate hover:bg-subtle",
  ghost: "text-ink hover:bg-subtle",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-step-0",
  sm: "h-9 px-4 text-step--1",
};

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

/** All calls to action on this site navigate, so Button renders an anchor. */
export function Button({ variant = "primary", size = "md", className = "", children, ...props }: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </a>
  );
}
