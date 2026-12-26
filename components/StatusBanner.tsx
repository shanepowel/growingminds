import { site } from "@/content/site";

/** Renders only when site.status is not "accepting". Copy lives in site.ts. */
export function StatusBanner() {
  const message = site.statusBanner[site.status];
  if (!message) return null;
  return (
    <div
      role="status"
      className="border-b border-ink/15 bg-warn px-6 py-2.5 text-center text-[14.5px] font-semibold text-ink-deep"
    >
      {message}
    </div>
  );
}
