"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

/** True after hydration — the theme is unknown during SSR. */
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/** 42×23px pill switch from the design; knob slides left (light) ↔ right (dark). */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative h-[23px] w-[42px] flex-none cursor-pointer rounded-full border border-border-strong bg-chip transition-colors duration-300"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[2px] h-[17px] w-[17px] rounded-full bg-accent transition-[left] duration-[250ms] ease-out",
          isDark ? "left-[22px]" : "left-[2px]",
        )}
      />
    </button>
  );
}
