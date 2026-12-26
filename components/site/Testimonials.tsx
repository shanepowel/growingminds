import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

/** Only quotes Sam has written permission for, never [QUOTE] placeholders. */
export function publishedTestimonials() {
  return site.testimonials.filter((t) => !isPlaceholder(t.quote));
}

/**
 * Editorial pull-quote section. Renders nothing when no permitted quote exists.
 */
export function Testimonials({ heading = "From a parent" }: { heading?: string }) {
  const quotes = publishedTestimonials();
  if (quotes.length === 0) return null;

  return (
    <div className={quotes.length === 1 ? "mx-auto max-w-[780px]" : ""}>
      <p className="gm-eyebrow mt-0 mb-5">{heading}</p>
      <div
        className={
          quotes.length === 1
            ? "grid grid-cols-1"
            : "grid grid-cols-1 gap-10 md:grid-cols-2"
        }
      >
        {quotes.map((t, i) => (
          <figure
            key={i}
            className="m-0 border-l-2 border-ink pl-6 md:pl-8"
          >
            <blockquote className="m-0 font-display text-[23px] leading-[1.45] font-normal text-ink md:text-[27px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 font-mono text-[12.5px] tracking-[0.06em] text-muted uppercase">
              {t.byline}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
