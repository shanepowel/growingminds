import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { site } from "@/content/site";

/** Warm framed editorial closing invitation above the deep green footer. */
export function CtaBand() {
  return (
    <section className="bg-paper">
      <div className="gm-container py-16 md:py-20">
        <div className="rounded-[16px] border border-rule bg-paper-warm p-7 md:p-11">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 sm:flex-row lg:col-span-7">
              <Image
                src="/brand/sam-avatar.webp"
                alt={`${site.tutor.name}, your tutor`}
                width={72}
                height={72}
                className="shrink-0 rounded-[12px] border border-rule object-cover"
              />
              <div>
                <p className="gm-eyebrow mt-0 mb-2">{site.footerCta.kicker}</p>
                <h2 className="mb-2.5">Let&rsquo;s talk about your child</h2>
                <p className="m-0 max-w-[46ch] text-[16px] leading-[1.65] text-body">
                  {site.footerCta.body}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Button href="/contact" variant="accent" className="group">
                <span>{site.footerCta.primary}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Button>
              <Button href={`mailto:${site.business.email}`} variant="secondary">
                Email {site.tutor.name}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
