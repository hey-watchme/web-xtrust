import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { finalCta } from "@/lib/copy";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-grad py-20 text-white sm:py-24">
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,212,102,0.25), transparent 45%)",
        }}
      />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl whitespace-pre-line text-balance text-base leading-relaxed text-white/85 sm:text-lg">
          {finalCta.sub}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={finalCta.primary.href} variant="white" size="lg" pulse>
            {finalCta.primary.label}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={finalCta.secondary.href}
            variant="ghost"
            size="lg"
            className="border border-white/30 text-white hover:bg-white/10 hover:text-white"
          >
            {finalCta.secondary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
