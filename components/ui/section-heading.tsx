import { Reveal } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  subtitle,
  align = "center",
}: {
  /** id for the h2 so sections can reference it via aria-labelledby */
  id?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" && "text-center")}>
      <Reveal
        as="h2"
        id={id}
        className="text-[32px] font-bold tracking-[-0.02em] md:text-[44px]"
      >
        {title}
      </Reveal>
      {subtitle ? (
        <Reveal
          as="p"
          delay={70}
          className="mt-2 text-[17px] text-foreground-mute md:text-[19px]"
        >
          {subtitle}
        </Reveal>
      ) : null}
    </div>
  );
}
