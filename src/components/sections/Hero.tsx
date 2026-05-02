import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { hero } from "@/lib/copy";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-soft-grad">
      <div className="orb h-72 w-72 -left-20 top-10 bg-brand-soft" />
      <div className="orb h-80 w-80 -right-24 top-32 bg-[#dfe7ff]" />
      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-white/70 px-3 py-1 text-xs font-medium text-brand-dark backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            {hero.eyebrow}
          </div>
          <h1 className="mt-6 whitespace-pre-line text-balance text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 whitespace-pre-line text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
            {hero.sub}
          </p>
          <ul className="mt-7 space-y-2.5">
            {hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-ink-soft">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={hero.primaryCta.href} variant="primary" size="lg" pulse>
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-soft via-white to-[#e6ecff] shadow-[0_30px_80px_rgba(10,19,48,0.18)]">
            <Image
              src="/images/hero_person.png"
              alt="XTRUSTを使う面談シーン"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>

          {hero.bubbles.map((bubble, i) => {
            const positions = [
              "top-6 -left-4",
              "top-1/2 -right-6 -translate-y-1/2",
              "bottom-6 left-6",
            ];
            return (
              <div
                key={bubble.label}
                className={`absolute ${positions[i]} float-y rounded-2xl bg-white/90 px-4 py-3 shadow-card backdrop-blur`}
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <div className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  {bubble.label}
                </div>
                <div className="text-lg font-bold text-brand-dark">
                  {bubble.value}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
