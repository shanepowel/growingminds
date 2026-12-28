"use client";

import { useEffect, useState } from "react";
import { SubjectCard } from "./SubjectCard";
import { Accordion } from "@/components/ui/accordion";
import { site } from "@/content/site";

/** The five subjects on /curriculum, one open at a time. Links such as #phonics open that subject. */
export function SubjectList() {
  const [open, setOpen] = useState<string>(site.subjects[0].slug);

  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1);
      if (!site.subjects.some((s) => s.slug === slug)) return;
      setOpen(slug);
      // Wait for the panels to change height before scrolling.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView()),
      );
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <Accordion type="single" collapsible value={open} onValueChange={setOpen}>
      {site.subjects.map((s) => (
        <SubjectCard key={s.slug} subject={s} />
      ))}
    </Accordion>
  );
}
