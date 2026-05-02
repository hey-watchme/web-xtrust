import { Check, X, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { compareRows } from "@/lib/copy";

export function Compare() {
  return (
    <section className="bg-bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="比較"
          title="クラウドSaaS / XTRUST / 手書きメモ"
          sub="「便利だがリスク」と「安全だが非効率」の中間に、XTRUSTがあります。"
        />
        <div className="mt-12 overflow-hidden rounded-card border border-rule bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-bg-soft text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-4 font-semibold">項目</th>
                  <th className="px-5 py-4 font-semibold">クラウドSaaS</th>
                  <th className="bg-brand-soft/60 px-5 py-4 font-bold text-brand-dark">
                    XTRUST
                  </th>
                  <th className="px-5 py-4 font-semibold">手書きメモ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {compareRows.map((row) => (
                  <tr key={row.label} className="hover:bg-bg-soft/40">
                    <td className="px-5 py-4 font-medium text-ink">{row.label}</td>
                    <td className="px-5 py-4 text-muted">
                      <Cell type="warn" text={row.saas} />
                    </td>
                    <td className="bg-brand-soft/30 px-5 py-4 text-ink">
                      <Cell type="ok" text={row.xtrust} />
                    </td>
                    <td className="px-5 py-4 text-muted">
                      <Cell type="neutral" text={row.paper} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Cell({ type, text }: { type: "ok" | "warn" | "neutral"; text: string }) {
  const Icon = type === "ok" ? Check : type === "warn" ? X : Minus;
  const color =
    type === "ok"
      ? "text-success"
      : type === "warn"
        ? "text-danger"
        : "text-muted";
  return (
    <span className="inline-flex items-center gap-2">
      <Icon className={`h-4 w-4 ${color}`} />
      {text}
    </span>
  );
}
