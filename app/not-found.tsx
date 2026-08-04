import type { Metadata } from "next";
import { PillLink } from "@/components/ui/pill-link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1024px] flex-col items-center px-6 py-32 text-center md:py-44">
      <p className="text-[17px] font-semibold text-accent">404</p>
      <h1 className="mt-3 text-[40px] leading-[1.05] font-bold tracking-[-0.03em] md:text-[64px]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-[480px] text-[19px] leading-[1.5] text-foreground-sub text-pretty">
        The link may be broken, or the page may have moved. Let&apos;s get you
        back on track.
      </p>
      <PillLink href="/" className="mt-10">
        Back to home
      </PillLink>
    </section>
  );
}
