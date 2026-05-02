export type Plan = {
  name: string;
  badge?: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "29,800",
    unit: "円 / 月（税抜）",
    description: "個人事業主・小規模事業者向け",
    features: [
      "デバイス 1 台",
      "月 50 時間まで",
      "紙印刷 / QR 共有",
      "メールサポート",
    ],
    cta: { label: "Starter で始める", href: "#contact" },
  },
  {
    name: "Professional",
    badge: "おすすめ",
    price: "79,800",
    unit: "円 / 月（税抜）",
    description: "中堅企業・複数拠点向け",
    features: [
      "デバイス 3 台",
      "月 200 時間まで",
      "業界別テンプレート",
      "電話 / オンラインサポート",
      "PoC 設計支援",
    ],
    cta: { label: "Professional を選ぶ", href: "#contact" },
    featured: true,
  },
  {
    name: "Enterprise",
    price: "200,000",
    unit: "円 / 月〜（税抜）",
    description: "大企業・全社展開向け",
    features: [
      "デバイス 10 台〜",
      "利用時間無制限",
      "オンプレ管理コンソール",
      "SLA 99.9%",
      "専任 CSM 配置",
    ],
    cta: { label: "Enterprise を相談する", href: "#contact" },
  },
];
