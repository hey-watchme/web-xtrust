import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={cn("max-w-3xl", alignCls, className)}>
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rule bg-brand-soft/60 px-3 py-1 text-xs font-medium tracking-wider text-brand-dark">
          {eyebrow}
        </div>
      )}
      <h2 className="text-balance text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-[44px]">
        {title}
      </h2>
      {sub && (
        <p className="mt-4 text-balance text-base leading-relaxed text-muted sm:text-lg">
          {sub}
        </p>
      )}
    </div>
  );
}
