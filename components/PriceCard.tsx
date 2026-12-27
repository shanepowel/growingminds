import { ArrowRight } from "lucide-react";
import { Button } from "./Button";

type Price = { label: string; price: string; duration?: string; note: string; cta?: string; href?: string };
type Tone = "paper" | "sky" | "meadow" | "butter" | "dark";

function toneMeta(tone: Tone): { card: string; topBar?: string } {
  switch (tone) {
    case "paper":
      return { card: "gm-card relative overflow-hidden", topBar: "bg-ink" };
    case "sky":
      return { card: "gm-card relative overflow-hidden", topBar: "bg-book-maths" };
    case "meadow":
      return { card: "gm-card relative overflow-hidden", topBar: "bg-book-phonics" };
    case "butter":
      return { card: "rounded-[18px] border border-butter-line bg-butter p-7" };
    case "dark":
      return { card: "gm-card-dark" };
    default: {
      const exhaustive: never = tone;
      return exhaustive;
    }
  }
}

/** One fee tier on /costs. */
export function PriceCard({
  tier,
  ctaHref,
  tone = "paper",
  unit,
}: {
  tier: Price;
  ctaHref?: string;
  tone?: Tone;
  unit?: string;
}) {
  const worded = tier.price.length > 8;
  const isDark = tone === "dark";
  const meta = toneMeta(tone);

  return (
    <div className={`${meta.card} flex flex-col justify-between gap-5`}>
      {meta.topBar && (
        <span aria-hidden className={`absolute inset-x-0 top-0 h-[4px] ${meta.topBar}`} />
      )}
      <div>
        <p className={`${isDark ? "gm-eyebrow-dark" : "gm-eyebrow"} mt-0 mb-3.5`}>
          {tier.label}
        </p>
        <div className="flex flex-wrap items-baseline gap-2">
          <p
            className={`m-0 font-display font-semibold tabular-nums ${
              isDark ? "text-white" : "text-ink"
            } ${worded ? "text-[28px] leading-[1.18]" : "text-[46px] leading-none"}`}
          >
            {tier.price}
          </p>
          {unit && !worded && (
            <span className={`text-[14px] font-medium ${isDark ? "text-on-dark/80" : "text-muted"}`}>
              {unit}
            </span>
          )}
        </div>
        {tier.duration && (
          <p className={`mt-2 mb-0 text-[14.5px] font-semibold ${isDark ? "text-accent-soft" : "text-green"}`}>
            {tier.duration}
          </p>
        )}
        <p
          className={`mt-3.5 mb-0 text-[15px] leading-[1.65] ${
            isDark ? "text-on-dark" : "text-body-dark"
          }`}
        >
          {tier.note}
        </p>
      </div>
      {tier.cta && ctaHref && (
        <div className="pt-1">
          <Button href={ctaHref} variant={isDark ? "sun" : "secondary"}>
            <span>{tier.cta}</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
