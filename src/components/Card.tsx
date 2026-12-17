import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "li";
  interactive?: boolean;
  children: ReactNode;
};

export function Card({ as: Tag = "div", interactive = false, className = "", children, ...props }: CardProps) {
  return (
    <Tag
      className={`rounded-card border border-border bg-surface shadow-card ${
        interactive ? "transition-colors duration-200 hover:border-border-strong" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
