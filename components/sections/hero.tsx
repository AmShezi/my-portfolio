import { site } from "@/data/site";
import { HeroLine, ParallaxHero } from "@/components/motion/motion-primitives";
import { PillLink } from "@/components/ui/pill-link";

export function Hero() {
  return (
    <ParallaxHero className="mx-auto max-w-[1024px] px-6 pt-24 pb-20 text-center md:pt-[140px] md:pb-[120px]">
      <HeroLine
        as="p"
        delay={0.05}
        duration={0.7}
        className="mb-4 text-[15px] font-semibold tracking-[-0.01em] text-accent md:text-[17px]"
      >
        {site.hero.eyebrow}
      </HeroLine>
      <h1 className="text-[44px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[56px] md:text-[72px]">
        <HeroLine as="span" blur delay={0.15} className="block">
          {site.hero.headline}
        </HeroLine>
        <HeroLine
          as="span"
          blur
          delay={0.3}
          className="block text-foreground-mute"
        >
          {site.hero.tagline}
        </HeroLine>
      </h1>
      <HeroLine
        as="p"
        delay={0.45}
        className="mx-auto mt-7 max-w-[560px] text-[19px] leading-[1.5] text-foreground-sub text-pretty md:text-[21px]"
      >
        {site.hero.subtext}
      </HeroLine>
      <HeroLine
        delay={0.58}
        className="mt-11 flex flex-wrap justify-center gap-4"
      >
        <PillLink href="/#work">See my work</PillLink>
        <PillLink href="/#contact" variant="secondary">
          Get in touch
        </PillLink>
      </HeroLine>
    </ParallaxHero>
  );
}
