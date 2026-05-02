import { Container } from "@/components/ui/Container";
import { logos } from "@/lib/copy";

export function LogoStrip() {
  return (
    <section className="bg-bg-soft py-12">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted">
          導入企業（一例）
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 md:grid-cols-8">
          {logos.map((name) => (
            <div
              key={name}
              className="flex h-10 items-center justify-center rounded-md border border-rule bg-white text-xs font-medium text-ink-soft"
            >
              {name}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
