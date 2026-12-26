import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

/** Only quotes Sam has written permission for, never [QUOTE] placeholders. */
export function publishedTestimonials() {
  return site.testimonials.filter((t) => !isPlaceholder(t.quote));
}

/** Literary pull-quote section. Renders nothing when no permitted quote exists. */
export function Testimonials({ heading = "From a parent" }: { heading?: string }) {
  const quotes = publishedTestimonials();
  if (quotes.length === 0) return null;

  if (quotes.length === 1) {
    const t = quotes[0];
    return (
      <figure className="mx-auto m-0 max-w-[760px] text-center">
        <div className="mx-auto mb-6 h-[2px] w-10 bg-accent" aria-hidden />
        <p className="gm-eyebrow mt-0 mb-5">{heading}</p>
        <blockquote className="m-0 font-display text-[25px] leading-[1.38] font-normal text-ink md:text-[32px]">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-[13.5px] font-semibold tracking-[0.08em] text-muted uppercase">
          {t.byline}
        </figcaption>
      </figure>
    );
  }

  return (
    <div>
      <p className="gm-eyebrow mt-0 mb-6">{heading}</p>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {quotes.map((t, i) => (
          <figure key={i} className="m-0 border-l-2 border-accent pl-6 md:pl-8">
            <blockquote className="m-0 font-display text-[23px] leading-[1.42] font-normal text-ink md:text-[26px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">
              {t.byline}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
