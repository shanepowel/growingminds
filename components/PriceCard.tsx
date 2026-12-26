import { ArrowRight } from "lucide-react";
import { Button } from "./Button";

type Price = { label: string; price: string; duration?: string; note: string; cta?: string };

/** One fee tier on /costs. */
export function PriceCard({ tier, ctaHref }: { tier: Price; ctaHref?: string }) {
  const worded = tier.price.length > 8;
  return (
    <div className="gm-card flex flex-col justify-between gap-4">
      <div>
        <p className="mt-0 mb-3 font-mono text-[12px] font-medium tracking-[0.1em] text-ochre uppercase">
          {tier.label}
        </p>
        <p
          className={`m-0 font-display font-medium text-ink tabular-nums ${
            worded ? "text-[26px] leading-[1.2]" : "text-[44px] leading-none"
          }`}
        >
          {tier.price}
        </p>
        {tier.duration && (
          <p className="mt-2 mb-0 text-[14.5px] font-semibold text-green">{tier.duration}</p>
        )}
        <p className="mt-3 mb-0 text-[15px] leading-[1.6] text-body">{tier.note}</p>
      </div>
      {tier.cta && ctaHref && (
        <div className="pt-2">
          <Button href={ctaHref} variant="secondary">
            <span>{tier.cta}</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
