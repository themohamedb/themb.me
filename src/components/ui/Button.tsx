import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
};

export function Button({ href, children, variant = "outline" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center whitespace-nowrap rounded-pill border px-5 py-[9px] text-xs font-semibold text-ink transition-colors";
  const variants = {
    solid: "bg-surface border-border hover:border-border-strong",
    outline: "bg-transparent border-border hover:border-border-strong",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
