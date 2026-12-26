import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Insight = { slug: string; tag: string; read: string; title: string; blurb: string };

/** One parent note on /insights. */
export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <Link
      href={`/insights/${insight.slug}`}
      className="group gm-card gm-card-link flex flex-col gap-3 text-inherit"
    >
      <span className="flex items-center gap-2 text-[11.5px] font-bold tracking-[0.12em] uppercase">
        <span className="text-accent-text">{insight.tag}</span>
        <span aria-hidden className="text-rule-strong">
          &middot;
        </span>
        <span className="font-semibold text-muted">{insight.read}</span>
      </span>
      <h2 className="text-[25px] leading-[1.18] text-ink transition-colors group-hover:text-green">
        {insight.title}
      </h2>
      <p className="m-0 text-[15.5px] leading-[1.65] text-body">{insight.blurb}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[14.5px] font-semibold text-ink group-hover:text-accent-text">
        <span>Read the note</span>
        <ArrowRight
          size={15}
          strokeWidth={2}
          aria-hidden
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
