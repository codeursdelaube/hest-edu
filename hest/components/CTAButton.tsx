import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "accent" | "outline";
  arrow?: boolean;
  className?: string;
};

const variants = {
  primary: "btn-solid",
  accent: "btn-light",
  outline: "btn-outline",
  ghost: "btn-outline-light",
} as const;

export default function CTAButton({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: Props) {
  return (
    <Link href={href} className={`btn-hest ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {arrow ? <ArrowRight className="size-4 shrink-0" aria-hidden /> : null}
    </Link>
  );
}
