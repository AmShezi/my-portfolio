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
  priority?: boolean;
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
  priority,
}: ProjectImageProps) {
  const shape =
    variant === "card" ? "h-[200px] rounded-xl" : "aspect-video rounded-[20px]";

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
        <span className="font-mono text-[12px] text-foreground-mute">
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full overflow-hidden", shape, className)}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 480px"}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
