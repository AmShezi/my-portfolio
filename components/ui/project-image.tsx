import Image from "next/image";
import { cn } from "@/lib/utils";

type ProjectImageProps = {
  image?: string;
  alt: string;
  /** Mono label shown inside the striped placeholder when no image is set */
  placeholderLabel: string;
  variant?: "card" | "detail";
  className?: string;
  sizes?: string;
  /** Load immediately instead of lazily, for an image that is visible on first load */
  eager?: boolean;
};

/**
 * Project screenshot slot: renders an optimized next/image when `image` is
 * set, otherwise the design's diagonal-stripe placeholder.
 */
export function ProjectImage({
  image,
  alt,
  placeholderLabel,
  variant = "card",
  className,
  sizes,
  eager = false,
}: ProjectImageProps) {
  // Screenshots are captured at 16:9, so both frames use that ratio and show
  // the whole image. `object-top` keeps the site's header in view if an image
  // with a different ratio is ever dropped in.
  const shape =
    variant === "card" ? "aspect-video rounded-xl" : "aspect-video rounded-card";

  if (!image) {
    return (
      <div
        role="img"
        aria-label={`${alt} — image coming soon`}
        className={cn(
          "stripe-placeholder flex w-full items-center justify-center",
          shape,
          className,
        )}
      >
        <span className="font-mono text-[12px] text-placeholder">
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full overflow-hidden bg-media", shape, className)}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 480px"}
        loading={eager ? "eager" : undefined}
        className="object-cover object-top"
      />
    </div>
  );
}
