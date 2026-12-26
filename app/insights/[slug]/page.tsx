import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { CtaBand } from "@/components/CtaBand";
import { InsightBody } from "@/components/site/InsightBody";
import { getInsight, insightSlugs } from "@/lib/insights";

// Static with ISR: new or edited Sanity notes refresh without a rebuild.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return insightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.blurb,
    alternates: { canonical: `/insights/${insight.slug}` },
  };
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) notFound();

  return (
    <>
      <PageIntro
        kicker={`${insight.tag} · ${insight.read}`}
        title={insight.title}
        lead={insight.blurb}
        narrow
      >
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-muted hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={2} aria-hidden />
          <span>All parent notes</span>
        </Link>
      </PageIntro>

      <Section narrow>
        <article className="max-w-[64ch]">
          <InsightBody value={insight.body} />
        </article>
        <div className="mt-10 border-t border-rule pt-6">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-green"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden />
            <span>Back to Insights</span>
          </Link>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
