import { WifiOff, Trash2, KeyRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/lib/copy";

const iconMap = {
  "wifi-off": WifiOff,
  "trash-2": Trash2,
  "key-round": KeyRound,
} as const;

export function Differentiation() {
  return (
    <section id="differentiation" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="3本柱"
          title="通信しない。保存しない。ログインしない。"
          sub="ありそうでなかった「引き算」のAIデバイス。それがXTRUSTです。"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {differentiators.map((d) => {
            const Icon = iconMap[d.icon as keyof typeof iconMap];
            return (
              <div
                key={d.title}
                className="group relative overflow-hidden rounded-card border border-rule bg-bg-soft p-8 text-center transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_10px_28px_rgba(26,77,255,0.3)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-ink">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.body}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
