import { site } from "@/content/site";

/** Full-bleed deep chalkboard green credentials ledger directly under the hero. */
export function TrustBar() {
  return (
    <section className="bg-ink text-on-dark">
      <div className="gm-container">
        <div className="grid grid-cols-1 divide-y divide-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {site.trust.map((t, i) => (
            <div
              key={t.title}
              className="py-7 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0"
            >
              <p className="gm-numeral mt-0 mb-2 text-[17px] text-accent-soft">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-0 mb-2 font-display text-[22px] font-medium leading-snug text-white">
                {t.title}
              </p>
              <p className="m-0 text-[14.5px] leading-[1.65] text-on-dark/90">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
