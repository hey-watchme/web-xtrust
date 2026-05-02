import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "XTRUST（エクストラスト） | オフラインAIメモデバイス",
  description:
    "通信しない・保存しない・ログインしない。対面会話の場に置く専用AIメモデバイス。医療・保険・士業・金融など、機微情報を扱う現場のための新しいスタンダード。",
  metadataBase: new URL("https://xtrust.example.com"),
  openGraph: {
    title: "XTRUST（エクストラスト） | オフラインAIメモデバイス",
    description:
      "通信しない・保存しない・ログインしない。会話の場に置く専用AIメモデバイス。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoJp.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
