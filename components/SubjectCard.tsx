import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CheckList } from "./CheckList";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { subjectSpine } from "@/lib/subjects";

type Subject = {
  slug: string;
  title: string;
  worry: string;
  long: string;
  session: readonly string[];
  outcomes: readonly string[];
};

/**
 * One subject on /curriculum: a row marked with its desk-book spine accent that
 * opens to the full detail. Closed panels stay in the HTML for search engines.
 */
export function SubjectCard({ subject }: { subject: Subject }) {
  const spine = subjectSpine(subject.slug);

  return (
    <AccordionItem value={subject.slug} id={subject.slug} className="scroll-mt-20">
      <AccordionTrigger className="py-4">
        <span className="flex items-center gap-4">
          <span className={`h-11 w-1.5 shrink-0 rounded-full ${spine.spine}`} aria-hidden />
          <span className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline">
            <span className="font-display text-[24px] leading-tight tracking-[-0.02em] sm:text-[28px]">
              {subject.title}
            </span>
            <span className="text-[15px] font-normal text-body">{subject.worry}</span>
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent
        forceMount
        className="max-w-none pr-0 pb-10"
        wrapperClassName="data-[state=closed]:hidden"
      >
        <div className="grid grid-cols-1 items-start gap-8 pt-2 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="mt-0 mb-6 max-w-[58ch] text-[16.5px] leading-[1.72] text-body-dark">
              {subject.long}
            </p>
            <div className={`rounded-[10px] border px-5 py-4 ${spine.wash}`}>
              <p className="gm-eyebrow mt-0 mb-2">In a typical session</p>
              {subject.session.map((para, i) => (
                <p
                  key={i}
                  className="mt-0 mb-2.5 text-[15px] leading-[1.65] text-body-dark last:mb-0"
                >
                  {para}
                </p>
              ))}
            </div>
            <Link
              href={`/contact?subject=${subject.slug}`}
              className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
            >
              <span>Ask about {subject.title}</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <p className="gm-eyebrow mt-0 mb-3">What we work on</p>
            <CheckList items={subject.outcomes} divided />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
