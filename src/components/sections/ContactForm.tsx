"use client";

import { Mail, Phone, Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function ContactForm() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="お問い合わせ"
          title="まずは資料請求・オンラインデモから"
          sub="営業日 1 〜 2 日以内に、担当よりご連絡いたします。"
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <aside className="rounded-card border border-rule bg-bg-soft p-7">
            <h3 className="text-lg font-bold text-ink">お電話・メールでも</h3>
            <p className="mt-2 text-sm text-muted">
              急ぎの方は、下記までお気軽にご連絡ください。
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-brand" />
                <div>
                  <div className="font-semibold text-ink">{site.phone}</div>
                  <div className="text-xs text-muted">{site.hours}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-brand" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink hover:text-brand"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 text-brand" />
                <div>
                  <div className="font-semibold text-ink">{site.company.name}</div>
                  <div className="text-xs text-muted">{site.company.address}</div>
                </div>
              </li>
            </ul>
          </aside>

          {/* Mockup form. No submit handler yet. */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid gap-5 rounded-card border border-rule bg-white p-7 shadow-card"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="会社名" name="company" placeholder="株式会社XXX" required />
              <Field label="部署 / 役職" name="position" placeholder="例：情報システム部 部長" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="お名前" name="name" placeholder="山田 太郎" required />
              <Field label="電話番号" name="tel" placeholder="03-0000-0000" type="tel" />
            </div>
            <Field
              label="メールアドレス"
              name="email"
              placeholder="taro@example.com"
              type="email"
              required
            />
            <SelectField
              label="ご検討中の業界"
              name="industry"
              options={[
                "保険",
                "医療",
                "士業",
                "金融",
                "教育",
                "製造",
                "その他",
              ]}
            />
            <TextareaField
              label="お問い合わせ内容"
              name="message"
              placeholder="例：保険代理店で募集人 30 名規模での導入を検討中です。PoC 可否を伺いたいです。"
            />
            <label className="flex items-start gap-2 text-xs text-muted">
              <input type="checkbox" required className="mt-0.5 accent-[var(--color-brand)]" />
              <span>
                <a href="#" className="text-brand underline">プライバシーポリシー</a>に同意します
              </span>
            </label>
            <div className="pt-2">
              <Button href="#" variant="primary" size="lg" className="w-full">
                送信する（モック）
              </Button>
              <p className="mt-3 text-center text-[11px] text-muted">
                ※ こちらは表示確認用のフォームです。送信機能は実装中です。
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="block w-full rounded-lg border border-rule bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="block w-full rounded-lg border border-rule bg-white px-4 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="" disabled>
          選択してください
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextareaField({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      <textarea
        name={name}
        placeholder={placeholder}
        rows={4}
        className="block w-full rounded-lg border border-rule bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
    </label>
  );
}
