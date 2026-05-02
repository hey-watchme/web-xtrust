import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/copy";

export function Steps() {
  return (
    <section id="steps" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="導入の流れ"
          title="情シス審査ゼロ。最短 2 週間で PoC 開始。"
          sub="お問い合わせから本導入まで、5 ステップで伴走します。"
        />
        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-rule to-transparent md:block"
          />
          <ol className="grid gap-6 md:grid-cols-5">
            {steps.map((s) => (
              <li key={s.num} className="relative">
                <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-rule">
                  <span className="font-display text-2xl font-bold text-brand-dark">
                    {s.num}
                  </span>
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-sm font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
