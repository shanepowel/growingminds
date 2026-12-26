"use client";

import { site } from "@/content/site";
import type { FaqBlock } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faqs() {
  return (
    <Accordion type="single" collapsible defaultValue="0-0">
      {site.faqs.map((group, gi) => (
        <div key={group.group} className="mb-10 last:mb-0">
          <p className="gm-eyebrow mt-0 mb-3.5">{group.group}</p>
          {group.items.map((item, ii) => (
            <AccordionItem key={`${gi}-${ii}`} value={`${gi}-${ii}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                {(item.a as readonly FaqBlock[]).map((block, bi) =>
                  typeof block === "string" ? (
                    <p key={bi} className={bi === 0 ? "m-0" : "mt-3 mb-0"}>
                      {block}
                    </p>
                  ) : (
                    <ul
                      key={bi}
                      className={`list-disc pl-5 ${bi === 0 ? "m-0" : "mt-2.5 mb-0"}`}
                    >
                      {block.map((li) => (
                        <li key={li} className="py-0.5">
                          {li}
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </div>
      ))}
    </Accordion>
  );
}
