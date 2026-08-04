import { site } from "@/data/site";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border-soft py-7 transition-colors duration-300">
      <Container className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-foreground-mute">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="text-[12px] text-foreground-mute">{site.footerNote}</p>
      </Container>
    </footer>
  );
}
