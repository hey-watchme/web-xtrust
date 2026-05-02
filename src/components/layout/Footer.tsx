import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const groups = [
  {
    title: "Product",
    links: [
      { label: "ソリューション", href: "#solution" },
      { label: "違い", href: "#differentiation" },
      { label: "業界別ユースケース", href: "#industry" },
      { label: "料金プラン", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "セキュリティ", href: "#security" },
      { label: "事例", href: "#cases" },
      { label: "導入ステップ", href: "#steps" },
      { label: "よくある質問", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "会社概要", href: "#" },
      { label: "ニュース", href: "#" },
      { label: "採用情報", href: "#" },
      { label: "プライバシーポリシー", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-rule bg-bg-soft">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/images/logo_xtrust_black.svg"
              alt="XTRUST"
              width={140}
              height={32}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              通信しない・保存しない・ログインしない、
              現場のためのオフラインAIメモデバイス。
            </p>
            <div className="mt-5 text-xs text-muted">
              <div className="font-semibold text-ink-soft">{site.company.name}</div>
              <div>{site.company.address}</div>
            </div>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-ink">{group.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition hover:text-brand">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-rule pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {site.company.name}. All rights reserved.</span>
          <span>{site.tagline}</span>
        </div>
      </Container>
    </footer>
  );
}
