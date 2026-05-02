"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/lib/copy";

export function Industry() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industry" className="bg-tint-grad py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="業界別"
          title="あなたの現場で、XTRUSTはこう使われる"
          sub="6 つの業界で、6 通りの使い方。共通するのは「会話に集中できる」体験です。"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {industries.map((ind, i) => (
            <button
              key={ind.key}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === i
                  ? "bg-brand text-white shadow-[0_8px_20px_rgba(26,77,255,0.25)]"
                  : "border border-rule bg-white text-ink-soft hover:border-brand/50 hover:text-brand"
              }`}
            >
              {ind.label}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl items-start gap-8 rounded-card border border-rule bg-white p-8 shadow-card md:grid-cols-[1.2fr_1fr]">
          <div>
            <h3 className="text-2xl font-bold text-ink">{current.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{current.body}</p>
          </div>
          <div className="rounded-xl bg-bg-soft p-5">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-dark">
              出力されるメモ項目
            </div>
            <ul className="space-y-2.5">
              {current.outputs.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm text-ink-soft">
                  <CheckCircle2 className="h-4 w-4 text-brand" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
