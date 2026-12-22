import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PillLinkProps = {
  href: string;
  /** primary: accent fill · light: white fill · secondary: outline */
  variant?: "primary" | "light" | "secondary";
  /** sm / sm-wide: navbar buttons · md: page CTAs */
  size?: "sm" | "sm-wide" | "md";
  /** Layout only (margins etc.) — don't override padding, colour or display */
  className?: string;
  children: ReactNode;
  /** Render a plain download anchor (e.g. for a CV PDF) */
  download?: boolean;
};

const variantClasses = {
  primary: "bg-accent font-medium text-background hover:bg-accent-hover",
  light: "bg-foreground font-medium text-background hover:bg-white",
  secondary: "border border-tag-line hover:border-muted",
} as const;

const sizeClasses = {
  sm: "px-4 py-2.5 text-[14px]",
  "sm-wide": "px-[18px] py-2.5 text-[14px]",
  md: "px-6 py-3.5 text-[15px]",
} as const;

/** Pill-shaped CTA. Internal hrefs use next/link; external open in a new tab. */
export function PillLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  download,
}: PillLinkProps) {
  const classes = cn(
    "inline-block rounded-full transition-colors duration-200",
    variantClasses[variant],
    variant === "secondary" &&
      (size !== "md"
        ? "text-secondary hover:text-foreground"
        : "text-foreground"),
    sizeClasses[size],
    className,
  );

  if (download) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }

  const isFile = /\.(pdf|docx?)$/i.test(href);
  if (isFile) {
    return (
      <a href={href} target="_blank" rel="noopener" className={classes}>
        {children}
      </a>
    );
  }

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href as Route} className={classes}>
        {children}
      </Link>
    );
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
