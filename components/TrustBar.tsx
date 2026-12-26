import { site } from "@/content/site";

/** Ruled three-column credentials ledger directly under the hero. */
export function TrustBar() {
  return (
    <section className="gm-band">
      <div className="gm-container">
        <div className="grid grid-cols-1 divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {site.trust.map((t, i) => (
            <div
              key={t.title}
              className="py-6 md:px-7 md:py-7 md:first:pl-0 md:last:pr-0"
            >
              <p className="mt-0 mb-2 font-mono text-[11.5px] font-medium tracking-[0.12em] text-ochre">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-0 mb-1.5 font-display text-[21px] font-medium leading-snug text-ink">
                {t.title}
              </p>
              <p className="m-0 text-[14.5px] leading-[1.6] text-body">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
