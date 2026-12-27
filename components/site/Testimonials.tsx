import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";

/** Only quotes Sam has written permission for, never [QUOTE] placeholders. */
export function publishedTestimonials() {
  return site.testimonials.filter((t) => !isPlaceholder(t.quote));
}

/** Literary Instrument Serif pull-quote section. Renders nothing when no permitted quote exists. */
export function Testimonials({ heading = "From a parent" }: { heading?: string }) {
  const quotes = publishedTestimonials();
  if (quotes.length === 0) return null;

  if (quotes.length === 1) {
    const t = quotes[0];
    return (
      <figure className="mx-auto m-0 max-w-[820px] text-center">
        <p className="gm-eyebrow mt-0 mb-5">{heading}</p>
        <blockquote className="gm-serif m-0 text-[30px] leading-[1.24] text-ink md:text-[42px]">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-7 text-[13px] font-bold tracking-[0.11em] text-body uppercase">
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
          <figure key={i} className="m-0 border-l-2 border-green pl-6 md:pl-8">
            <blockquote className="gm-serif m-0 text-[27px] leading-[1.3] text-ink md:text-[32px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-[12.5px] font-bold tracking-[0.1em] text-body uppercase">
              {t.byline}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
