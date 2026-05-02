import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cases } from "@/lib/copy";

export function Cases() {
  return (
    <section id="cases" className="bg-bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="導入事例"
          title="現場が、変わりはじめている"
          sub="セキュリティと業務効率を両立させた、3 つの現場のストーリー。"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-card border border-rule bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <Quote className="h-8 w-8 text-brand-soft" />
              <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-brand">
                {c.industry}
              </div>
              <h3 className="mt-2 text-lg font-bold leading-snug text-ink">
                {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.body}</p>
              <div className="mt-6 inline-flex items-center text-xs font-semibold text-brand">
                ケーススタディを読む →
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
