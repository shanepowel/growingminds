import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { PriceCard } from "@/components/PriceCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Costs",
  description:
    "Simple, clear KS1 tutoring prices for 45 minute sessions: £27 online, £35 at my home in Waterlooville, £40 at your home. No joining fee and no contract.",
  alternates: { canonical: "/costs" },
};

export default function CostsPage() {
  const sessionTiers = site.pricing.slice(0, 3);
  const additionalTiers = site.pricing.slice(3);

  return (
    <>
      <PageIntro kicker="45 minute sessions" title="Costs" lead={site.costs.lead}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {sessionTiers.map((p) => (
            <PriceCard key={p.label} tier={p} ctaHref={site.blockQuoteHref} />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {additionalTiers.map((p) => (
            <PriceCard key={p.label} tier={p} ctaHref={site.blockQuoteHref} />
          ))}
        </div>
      </PageIntro>

      <Section tone="sage">
        <p className="gm-eyebrow mt-0 mb-6">Practical details</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {site.policies.map((pol) => (
            <div key={pol.title} className="border-t border-ink/25 pt-5">
              <h2 className="mb-2.5 text-[23px]">{pol.title}</h2>
              <p className="m-0 text-[15.5px] leading-[1.65] text-body-dark">{pol.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
