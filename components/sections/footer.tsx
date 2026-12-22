import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-section-line">
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-4 p-6 text-[13px] text-muted">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="font-mono">{site.footerNote}</span>
      </div>
    </footer>
  );
}
