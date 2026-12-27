import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type NativeSelectSize = "sm" | "default";

function nativeSelectSizeClass(size: NativeSelectSize): string {
  switch (size) {
    case "sm":
      return "py-1.5";
    case "default":
      return "";
    default: {
      const exhaustive: never = size;
      return exhaustive;
    }
  }
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: NativeSelectSize }) {
  return (
    <div data-slot="native-select-wrapper" className="relative w-full">
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "gm-field appearance-none pr-10 aria-invalid:border-danger",
          nativeSelectSizeClass(size),
          className,
        )}
        {...props}
      />
      <ChevronDown
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />;
}

function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup };
