import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { BlobImage } from "./BlobImage";
import { site } from "@/content/site";

/** Asymmetric editorial home hero: typography left, crisp framed portrait right. */
export function Hero() {
  return (
    <section className="bg-paper">
      <div className="gm-container py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <p className="gm-eyebrow mt-0 mb-5">
              Waterlooville &amp; online &middot; Key Stage 1 (ages 5 to 7)
            </p>
            <h1 className="max-w-[15ch]">{site.hero.heading}</h1>
            <p className="gm-lead mt-6 mb-0">{site.hero.lead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/contact">
                <span>{site.hero.primaryCta}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden />
              </Button>
              <Button href="/contact" variant="secondary">
                {site.hero.secondaryCta}
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-5">
              <p className="m-0 font-display text-[19px] italic text-ochre">
                {site.hero.scriptNote}
              </p>
              <span className="font-mono text-[12px] tracking-[0.04em] text-muted">
                {site.business.credentialLine}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BlobImage
              src="/brand/hero.webp"
              alt={site.hero.imageAlt}
              priority
              minHeight={440}
              caption={`${site.tutor.fullName}, QTS · Over ${site.tutor.yearsExperience} years in Key Stage 1`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
