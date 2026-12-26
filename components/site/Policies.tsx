"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Tab = "privacy" | "terms";

function slugify(h: string) {
  return h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Policies() {
  const [tab, setTab] = useState<Tab>("privacy");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("tab");
    const hash = window.location.hash.replace("#", "");
    if (q === "terms" || hash === "terms") setTab("terms");
    else if (q === "privacy" || hash === "privacy") setTab("privacy");
  }, []);

  const select = (t: Tab) => {
    setTab(t);
    if (typeof history !== "undefined") {
      history.replaceState(null, "", t === "terms" ? "?tab=terms" : "?tab=privacy");
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "privacy", label: "Privacy notice" },
    { id: "terms", label: "Tutoring terms" },
  ];

  return (
    <>
      <p className="gm-eyebrow mt-0 mb-3">The small print</p>
      <h1 className="mb-6" style={{ fontSize: "var(--text-h1-page)" }}>
        Policies
      </h1>

      <Tabs value={tab} onValueChange={(v) => select(v as Tab)}>
        <TabsList aria-label="Policies" className="mb-8">
          {tabs.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((t) => (
          <TabsContent key={t.id} value={t.id}>
            <PolicyDoc doc={t.id === "privacy" ? site.legal.privacy : site.legal.terms} />
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}

function PolicyDoc({
  doc,
}: {
  doc: { updated: string; sections: readonly { h: string; p: string }[] };
}) {
  return (
    <>
      <p className="mt-0 mb-6 font-mono text-[12.5px] text-muted">
        Last updated {doc.updated}
      </p>

      <nav aria-label="On this page" className="gm-card-linen mb-10 p-5">
        <p className="gm-eyebrow mt-0 mb-3">On this page</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {doc.sections.map((s) => (
            <a
              key={s.h}
              href={`#${slugify(s.h)}`}
              className="text-[14.5px] font-medium text-ink underline decoration-rule-strong underline-offset-3 hover:text-green hover:decoration-green"
            >
              {s.h}
            </a>
          ))}
        </div>
      </nav>

      <div className="min-w-0 divide-y divide-rule border-t border-rule">
        {doc.sections.map((s) => (
          <div
            key={s.h}
            id={slugify(s.h)}
            className="scroll-mt-28 py-6"
          >
            <h2 className="mb-2.5 text-[23px]">{s.h}</h2>
            <p className="m-0 max-w-[66ch] text-[16.5px] leading-[1.75] text-body-dark">
              {s.p}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
