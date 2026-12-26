import Image from "next/image";

/**
 * Image paths that exist in /public/brand. Crops of Sam's photo come from
 * scripts/photo-variants.cjs; whiteboard-task and home-session are
 * illustrations from scripts/placeholder-images.cjs until real photos arrive.
 */
const SHIPPED = new Set<string>([
  "/brand/hero.webp",
  "/brand/sam-portrait.webp",
  "/brand/tutoring-space.webp",
  "/brand/home-session.webp",
  "/brand/whiteboard-task.webp",
  "/brand/waterlooville.webp",
]);

type Props = {
  src: string;
  alt: string;
  variant?: "a" | "b";
  priority?: boolean;
  minHeight?: number;
  caption?: string;
  objectPosition?: string;
  matted?: boolean;
};

/** Studio-framed editorial photograph with optional bookplate matte backing. */
export function BlobImage({
  src,
  alt,
  priority,
  minHeight = 420,
  caption,
  objectPosition = "center top",
  matted = false,
}: Props) {
  if (!SHIPPED.has(src)) {
    return (
      <figure className="m-0">
        <div
          className="gm-photo-frame grid w-full place-items-center p-6"
          style={{ minHeight }}
        >
          <span className="max-w-[34ch] text-center text-[13.5px] leading-relaxed text-muted">
            {alt}
          </span>
        </div>
        {caption && (
          <figcaption className="mt-3 text-[13px] text-muted">{caption}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="m-0">
      <div className={matted ? "relative pb-2.5 pr-2.5" : ""}>
        {matted && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[12px] border border-rule bg-paper-warm"
          />
        )}
        <div className="gm-photo-frame relative w-full" style={{ minHeight }}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 560px"
            style={{ objectFit: "cover", objectPosition }}
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3.5 text-[13px] font-medium tracking-[0.01em] text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
