import Image from "next/image";
import { Mic, ListTree, CheckSquare, Printer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/lib/copy";

const icons = [Mic, ListTree, CheckSquare, Printer];

export function Solution() {
  return (
    <section id="solution" className="bg-tint-grad py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="ソリューション"
          title="会話の場に置ける“AIホワイトボード”"
          sub="電源を入れて置くだけ。XTRUSTが、面談中に4つの仕事を同時に進めます。"
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-br from-brand-soft to-white blur-2xl" />
            <div className="overflow-hidden rounded-[24px] border border-white bg-white p-4 shadow-card-hover">
              <Image
                src="/images/device.png"
                alt="XTRUST デバイス"
                width={800}
                height={800}
                className="h-auto w-full rounded-[16px] object-cover"
              />
            </div>
          </div>

          <ol className="space-y-4">
            {solutions.map((s, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={s.step}
                  className="group flex gap-5 rounded-card border border-rule bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_8px_24px_rgba(26,77,255,0.25)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="mb-1 inline-flex items-center gap-2">
                      <span className="font-display text-xs font-semibold tracking-widest text-brand">
                        STEP {s.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
