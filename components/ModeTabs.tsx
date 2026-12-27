"use client";

import { ArrowRight } from "lucide-react";
import { BlobImage } from "./BlobImage";
import { Button } from "./Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { site } from "@/content/site";

/** "How a session works" on /curriculum. Three modes; arrow keys move between tabs. */
export function ModeTabs() {
  return (
    <Tabs defaultValue={site.modes[0].id}>
      <TabsList aria-label="Ways to have a session" className="mb-8">
        {site.modes.map((m) => (
          <TabsTrigger key={m.id} value={m.id}>
            {m.title}
          </TabsTrigger>
        ))}
      </TabsList>

      {site.modes.map((mode) => (
        <TabsContent
          key={mode.id}
          value={mode.id}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-7">
            <h3 className="mb-4 text-[28px]">{mode.heading}</h3>
            {mode.body.map((para, i) => (
              <p
                key={i}
                className="mt-0 mb-4 max-w-[60ch] text-[16.5px] leading-[1.7] text-body-dark last:mb-0"
              >
                {para}
              </p>
            ))}
            {"showAreas" in mode && mode.showAreas === true && (
              <div className="mt-6 border-t border-rule pt-4">
                <p className="gm-eyebrow mt-0 mb-2">Areas covered</p>
                <p className="m-0 text-[15px] leading-[1.7] text-body">
                  {site.business.areasCovered.join(" · ")}
                </p>
              </div>
            )}
            <div className="mt-6">
              <Button href={`/contact?mode=${mode.id}`} variant="secondary">
                <span>Ask about this way of learning</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden />
              </Button>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <BlobImage
              src={mode.image}
              alt={mode.imageAlt}
              minHeight={300}
              objectPosition="center"
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
