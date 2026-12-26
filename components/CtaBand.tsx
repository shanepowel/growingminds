import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { site } from "@/content/site";

/** Calm editorial closing invitation above the footer. */
export function CtaBand() {
  return (
    <section className="border-t border-rule bg-paper">
      <div className="gm-container py-16 md:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex items-start gap-5 lg:col-span-7">
            <Image
              src="/brand/sam-avatar.webp"
              alt={`${site.tutor.name}, your tutor`}
              width={64}
              height={64}
              className="mt-1 shrink-0 rounded-[8px] border border-rule object-cover"
            />
            <div>
              <p className="gm-eyebrow mt-0 mb-2">{site.footerCta.kicker}</p>
              <h2 className="mb-3">Let&rsquo;s talk about your child</h2>
              <p className="m-0 max-w-[48ch] text-[16.5px] leading-[1.65] text-body">
                {site.footerCta.body}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Button href="/contact">
              <span>{site.footerCta.primary}</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden />
            </Button>
            <Button href={`mailto:${site.business.email}`} variant="secondary">
              Email {site.tutor.name}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
