import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "sun" | "secondary" | "onDark" | "onDarkOutline";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  type?: "button" | "submit";
  className?: string;
};

function variantClass(variant: Variant): string {
  switch (variant) {
    case "primary":
      return "gm-btn gm-btn-primary";
    case "accent":
      return "gm-btn gm-btn-accent";
    case "sun":
      return "gm-btn gm-btn-sun";
    case "secondary":
      return "gm-btn gm-btn-secondary";
    case "onDark":
      return "gm-btn gm-btn-on-dark";
    case "onDarkOutline":
      return "gm-btn gm-btn-on-dark-outline";
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}: Props) {
  const cls = `${variantClass(variant)} ${className}`.trim();
  if (href) {
    return href.startsWith("/") ? (
      <Link href={href} className={cls}>
        {children}
      </Link>
    ) : (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
