import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "white";
  size?: "md" | "lg";
  pulse?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  pulse = false,
  className,
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform";
  const sizes = {
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };
  const variants = {
    primary:
      "bg-brand text-white shadow-[0_8px_24px_rgba(26,77,255,0.25)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(26,77,255,0.35)] hover:bg-brand-dark",
    secondary:
      "bg-white text-ink border border-rule hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand",
    ghost: "text-ink hover:text-brand",
    white:
      "bg-white text-brand-dark hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)]",
  };
  return (
    <Link
      href={href}
      className={cn(
        base,
        sizes[size],
        variants[variant],
        pulse && "cta-pulse",
        className
      )}
    >
      {children}
    </Link>
  );
}
