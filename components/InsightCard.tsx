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
      <span className="flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.1em] text-ochre uppercase">
        <span>{insight.tag}</span>
        <span aria-hidden className="text-rule-strong">
          &middot;
        </span>
        <span className="text-muted">{insight.read}</span>
      </span>
      <h2 className="text-[24px] leading-[1.2] text-ink transition-colors group-hover:text-green">
        {insight.title}
      </h2>
      <p className="m-0 text-[15.5px] leading-[1.65] text-body">{insight.blurb}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[14.5px] font-semibold text-ink group-hover:text-green">
        <span>Read the note</span>
        <ArrowRight size={15} strokeWidth={2} aria-hidden />
      </span>
    </Link>
  );
}
