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
};

/** Clean editorial framed photograph with crisp rectangular edges. */
export function BlobImage({
  src,
  alt,
  priority,
  minHeight = 420,
  caption,
  objectPosition = "center top",
}: Props) {
  if (!SHIPPED.has(src)) {
    return (
      <figure className="m-0">
        <div
          className="gm-photo-frame grid w-full place-items-center p-6"
          style={{ minHeight }}
        >
          <span className="max-w-[34ch] text-center font-mono text-xs leading-relaxed text-muted">
            {alt}
          </span>
        </div>
        {caption && (
          <figcaption className="mt-2.5 font-mono text-[12px] text-muted">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="m-0">
      <div className="gm-photo-frame w-full" style={{ minHeight }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 540px"
          style={{ objectFit: "cover", objectPosition }}
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 flex items-center justify-between gap-3 border-t border-rule pt-2 font-mono text-[11.5px] tracking-[0.04em] text-muted">
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
