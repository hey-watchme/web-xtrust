import { Container } from "@/components/ui/Container";
import { awards } from "@/lib/copy";

export function AwardStrip() {
  return (
    <section className="border-y border-rule bg-white">
      <Container className="py-8">
        <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
          {awards.map((a) => (
            <div key={a.label} className="text-center">
              <div className="text-xl font-bold text-brand-dark sm:text-2xl">
                {a.value}
              </div>
              <div className="mt-1 text-xs text-muted">{a.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
