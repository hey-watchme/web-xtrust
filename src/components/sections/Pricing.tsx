import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { plans } from "@/lib/pricing";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section id="pricing" className="bg-bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="料金プラン"
          title="現場の規模に合わせて、3 つのプラン"
          sub="どのプランも、初期費用・契約期間の縛りなし。1 ヶ月単位で見直し可能です。"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-card border bg-white p-8 transition-all hover:-translate-y-1",
                plan.featured
                  ? "border-brand shadow-[0_24px_60px_rgba(26,77,255,0.18)] ring-1 ring-brand/20"
                  : "border-rule shadow-card"
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow-card">
                  {plan.badge}
                </div>
              )}
              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted">{plan.description}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold text-ink">
                  {plan.price}
                </span>
                <span className="text-sm text-muted">{plan.unit}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button
                  href={plan.cta.href}
                  variant={plan.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta.label}
                </Button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted">
          ※ 表示価格はすべて税抜です。デバイス本体費用は別途お見積りいたします。
        </p>
      </Container>
    </section>
  );
}
