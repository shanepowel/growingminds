import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { site } from "@/content/site";

/** Confident deep botanical closing invitation band that runs into the matching footer. */
export function CtaBand() {
  return (
    <section className="gm-dark bg-forest text-on-dark">
      <div className="gm-container">
        <div className="grid grid-cols-1 items-center gap-9 border-b border-white/15 py-16 md:py-20 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-7">
            <Image
              src="/brand/sam-avatar.webp"
              alt={`${site.tutor.name}, your tutor`}
              width={84}
              height={84}
              className="shrink-0 rounded-[18px] border-2 border-white/25 object-cover"
            />
            <div>
              <p className="gm-eyebrow-dark mt-0 mb-2.5">{site.footerCta.kicker}</p>
              <h2 className="mb-3 text-white">
                Let&rsquo;s talk about{" "}
                <span className="gm-serif font-normal italic text-accent-soft text-[1.12em]">
                  your child
                </span>
              </h2>
              <p className="m-0 max-w-[46ch] text-[16.5px] leading-[1.65] text-on-dark">
                {site.footerCta.body}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
            <Button href="/contact" variant="sun" className="group px-6">
              <span>{site.footerCta.primary}</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Button>
            <Button href={`mailto:${site.business.email}`} variant="onDarkOutline" className="px-6">
              Email {site.tutor.name}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
