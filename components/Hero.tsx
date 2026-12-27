import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "./Button";
import { site } from "@/content/site";

/**
 * Splits the last two words of the hero heading so the closing phrase
 * ("to grow.") can be rendered in luminous Instrument Serif italic.
 */
function splitHeadline(heading: string): { lead: string; accent: string } {
  const words = heading.trim().split(/\s+/);
  if (words.length < 3) return { lead: heading, accent: "" };
  return {
    lead: words.slice(0, -2).join(" "),
    accent: words.slice(-2).join(" "),
  };
}

/** Sunlit British editorial hero with mixed grotesque/serif typography and full-bleed portrait. */
export function Hero() {
  const { lead, accent } = splitHeadline(site.hero.heading);

  return (
    <section className="gm-grid-paper relative overflow-hidden bg-paper">
      <div className="gm-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <p className="gm-eyebrow mt-0 mb-5">
              Waterlooville &amp; online &middot; Key Stage 1 (ages 5 to 7)
            </p>

            <h1 className="max-w-[14ch]">
              {lead}
              {accent && (
                <>
                  {" "}
                  <span className="gm-serif relative inline-block font-normal italic text-green text-[1.12em]">
                    {accent}
                    <svg
                      viewBox="0 0 180 14"
                      fill="none"
                      aria-hidden
                      className="pointer-events-none absolute -bottom-2.5 left-0 h-[9px] w-full text-pencil"
                    >
                      <path
                        d="M3 10.5C44 4 128 3 177 8.5"
                        stroke="currentColor"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              )}
            </h1>

            <p className="gm-lead mt-7 mb-0 max-w-[46ch]">{site.hero.lead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/contact" variant="accent" className="group px-6">
                <span>{site.hero.primaryCta}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Button>
              <Button href={`mailto:${site.business.email}`} variant="secondary" className="px-6">
                {site.hero.secondaryCta}
              </Button>
            </div>

            <p className="mt-4 mb-0 text-[13.5px] text-muted">
              Free 15 minute chat &middot; No contract &middot; Replies within one working day
            </p>

            <p className="gm-serif mt-9 mb-0 border-t border-rule pt-5 text-[25px] leading-snug italic text-ink">
              {site.hero.scriptNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[22px] border border-rule bg-surface">
              <div className="relative min-h-[420px] w-full sm:min-h-[480px] lg:min-h-[520px]">
                <Image
                  src="/brand/hero.webp"
                  alt={site.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-rule bg-surface px-5 py-3.5">
                <div className="min-w-0">
                  <p className="m-0 font-display text-[15.5px] font-semibold text-ink">
                    {site.tutor.fullName}, QTS
                  </p>
                  <p className="m-0 text-[13px] text-muted">
                    Over {site.tutor.yearsExperience} years in Key Stage 1
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sage-pale px-3 py-1 text-[12px] font-semibold text-green">
                  <ShieldCheck size={14} strokeWidth={2} aria-hidden />
                  Enhanced DBS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
