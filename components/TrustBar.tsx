import { Check } from "lucide-react";
import { site } from "@/content/site";

/** Quiet gallery-white credentials strip directly below the hero. */
export function TrustBar() {
  return (
    <section className="border-y border-rule bg-surface">
      <div className="gm-container">
        <div className="grid grid-cols-1 divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {site.trust.map((t) => (
            <div
              key={t.title}
              className="flex items-start gap-3.5 py-4 md:px-7 md:py-7 md:first:pl-0 md:last:pr-0"
            >
              <span
                aria-hidden
                className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sage-pale text-green"
              >
                <Check size={12} strokeWidth={2.75} />
              </span>
              <div className="min-w-0">
                <p className="mt-0 mb-1 font-display text-[17.5px] font-semibold leading-snug text-ink">
                  {t.title}
                </p>
                <p className="m-0 text-[14.5px] leading-[1.6] text-body">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
