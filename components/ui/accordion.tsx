"use client";

import * as React from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-rule first:border-t", className)}
      {...props}
    />
  );
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="m-0 flex text-[17px]">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex min-h-12 w-full cursor-pointer items-center gap-4 bg-transparent py-5 text-left",
          "font-body text-[17px] font-semibold leading-snug text-ink transition-colors hover:text-green",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green",
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        <span
          aria-hidden
          className="ms-auto grid size-7 shrink-0 place-items-center text-muted transition-colors group-hover:text-ink group-data-[state=open]:text-ink"
        >
          <Plus size={17} strokeWidth={1.75} className="group-data-[state=open]:hidden" />
          <Minus size={17} strokeWidth={1.75} className="hidden group-data-[state=open]:block" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  wrapperClassName,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content> & { wrapperClassName?: string }) {
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" className={wrapperClassName} {...props}>
      <div className={cn("max-w-[66ch] pb-6 pr-8 text-[16px] leading-[1.7] text-body", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
