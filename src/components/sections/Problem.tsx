import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { problems } from "@/lib/copy";

export function Problem() {
  return (
    <section id="problem" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="課題"
          title={"AIが必要な現場ほど、\nAIを導入できなかった。"}
          sub="クラウドAIの便利さと、機微情報を扱う現場のリアル。その間にある5つのギャップ。"
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {problems.map((p, i) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-card border border-rule bg-bg-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover"
            >
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="mb-1 text-[11px] font-semibold tracking-widest text-brand">
                0{i + 1}
              </div>
              <h3 className="mb-2 text-base font-bold text-ink">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
