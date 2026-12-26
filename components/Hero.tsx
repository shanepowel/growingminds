import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "./Button";
import { BlobImage } from "./BlobImage";
import { site } from "@/content/site";

/** Editorial sunlit hero: Fraunces display typography left, matted portrait right. */
export function Hero() {
  return (
    <section className="bg-paper">
      <div className="gm-container py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="mb-5 inline-flex items-start gap-2.5 self-start">
              <span className="mt-[5px] size-2 shrink-0 rounded-full bg-accent" aria-hidden />
              <p className="gm-eyebrow m-0">
                Waterlooville &amp; online &middot; Key Stage 1 (ages 5 to 7)
              </p>
            </div>

            <h1 className="max-w-[14ch]">{site.hero.heading}</h1>
            <p className="gm-lead mt-6 mb-0 max-w-[48ch]">{site.hero.lead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/contact" variant="accent" className="group">
                <span>{site.hero.primaryCta}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Button>
              <Button href="/contact" variant="secondary">
                {site.hero.secondaryCta}
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-rule pt-5">
              <p className="m-0 font-display text-[20px] italic text-accent-text">
                {site.hero.scriptNote}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted">
                <ShieldCheck size={15} strokeWidth={1.9} aria-hidden className="text-green" />
                <span>{site.business.credentialLine}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BlobImage
              src="/brand/hero.webp"
              alt={site.hero.imageAlt}
              priority
              matted
              minHeight={460}
              caption={`${site.tutor.fullName}, QTS · Over ${site.tutor.yearsExperience} years in Key Stage 1`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
