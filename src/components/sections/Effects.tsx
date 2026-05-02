import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { effects } from "@/lib/copy";

export function Effects() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="導入効果"
          title="数字で見る、XTRUSTのインパクト"
          sub="導入企業 120 社の平均値（2026 年 1 月時点）"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {effects.map((e) => (
            <div
              key={e.label}
              className="relative overflow-hidden rounded-card border border-rule bg-bg-soft p-7 transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="font-display text-5xl font-bold leading-none tracking-tight text-brand-dark">
                {e.value}
              </div>
              <div className="mt-3 text-sm font-semibold text-ink">{e.label}</div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{e.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
