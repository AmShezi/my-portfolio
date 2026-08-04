import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PillLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
  /** Render a plain download anchor (e.g. for a CV PDF) */
  download?: boolean;
};

const variantClasses = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-accent text-link hover:bg-tint",
} as const;

const sizeClasses = {
  sm: "px-4 py-1.5 text-[13px]",
  md: "px-7 py-3 text-[17px]",
  lg: "px-9 py-3.5 text-[17px]",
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
