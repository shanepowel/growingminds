"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type FieldOrientation = "vertical" | "horizontal" | "responsive";

function fieldOrientationClass(orientation: FieldOrientation): string {
  switch (orientation) {
    case "vertical":
      return "flex-col [&>*]:w-full";
    case "horizontal":
      return "flex-row items-center [&>[data-slot=field-label]]:flex-auto";
    case "responsive":
      return "flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto";
    default: {
      const exhaustive: never = orientation;
      return exhaustive;
    }
  }
}

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("m-0 flex flex-col border-0 p-0", className)}
      {...props}
    />
  );
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("gm-label mb-2", className)}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("group/field-group @container/field-group flex w-full flex-col gap-5", className)}
      {...props}
    />
  );
}

function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & { orientation?: FieldOrientation }) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn("group/field flex w-full gap-0", fieldOrientationClass(orientation), className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex flex-1 flex-col gap-1 leading-snug", className)}
      {...props}
    />
  );
}

function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "gm-label has-[>[data-slot=field]]:has-data-[state=checked]:border-ink has-[>[data-slot=field]]:has-data-[state=checked]:bg-sage-pale",
        className,
      )}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-title"
      className={cn("flex w-fit items-center gap-2 text-sm leading-snug font-semibold text-ink", className)}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("mt-1.5 text-[13.5px] leading-normal text-muted", className)}
      {...props}
    />
  );
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & { children?: React.ReactNode }) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn("relative my-1 flex items-center", className)}
      {...props}
    >
      <Separator />
      {children && (
        <span className="bg-surface px-2 text-xs text-muted">{children}</span>
      )}
    </div>
  );
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>;
}) {
  const messages = React.useMemo(() => {
    if (children) return null;
    if (!errors?.length) return null;
    const unique = [...new Set(errors.map((e) => e?.message).filter(Boolean))] as string[];
    return unique.length ? unique : null;
  }, [children, errors]);

  if (!children && !messages) return null;

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("mt-1.5 text-[13.5px] font-semibold text-danger", className)}
      {...props}
    >
      {children ??
        (messages && messages.length === 1 ? (
          messages[0]
        ) : (
          <ul className="ml-4 flex list-disc flex-col gap-1">
            {messages?.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        ))}
    </div>
  );
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
};
