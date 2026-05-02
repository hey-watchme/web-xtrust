import { Shield, FileText, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { securityPoints } from "@/lib/copy";

export function Security() {
  return (
    <section id="security" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="セキュリティ"
          title="情シス・法務の懸念に、設計で答える"
          sub="「導入してから困った」をなくすために、ハードウェア設計から考え抜いた7ポイント。"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ul className="grid gap-3 sm:grid-cols-2">
            {securityPoints.map((p) => (
              <li
                key={p.title}
                className="flex gap-3 rounded-card border border-rule bg-bg-soft p-5 transition hover:bg-white hover:shadow-card"
              >
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <div className="text-sm font-bold text-ink">{p.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <aside className="self-start rounded-card border border-rule bg-brand-soft/40 p-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-dark">
              <FileText className="h-4 w-4" />
              提供資料パッケージ
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink">
              情シス・法務向けに、すぐ展開できる資料を一式ご用意しています。
            </h3>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              <li>・ ホワイトペーパー（技術仕様）</li>
              <li>・ セキュリティ評価書（ISMAP 準拠）</li>
              <li>・ DPA / 個人情報取扱い同意書 雛形</li>
              <li>・ 第三者監査レポート</li>
            </ul>
            <Button href="#contact" variant="primary" className="mt-7">
              <Download className="h-4 w-4" /> 資料を一括ダウンロード
            </Button>
          </aside>
        </div>
      </Container>
    </section>
  );
}
