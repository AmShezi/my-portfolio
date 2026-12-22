"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    // Dark-only for now: the light palette isn't designed yet. To bring the
    // toggle back, drop `forcedTheme`, add light tokens in globals.css and
    // render <ThemeToggle /> (components/ui/theme-toggle.tsx) in the navbar.
    <NextThemesProvider attribute="class" forcedTheme="dark" defaultTheme="dark">
      {children}
    </NextThemesProvider>
  );
}
