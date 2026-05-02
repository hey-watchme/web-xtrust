# XTRUST（エクストラスト） - 製品ランディングページ

XTRUST 社が提供する **オフライン AI メモデバイス「XTRUST（エクストラスト）」** の製品サイト（セールス特化型 LP）。
デザイン見本（`design/Memo - Ambient memo/`）をベースに、Next.js + Tailwind CSS で再構築する。

> **命名について**: デザインフォルダ内では旧称「Memo」と表記されている箇所があるが、**正式サービス名は「XTRUST（エクストラスト）」**。本実装ではすべて XTRUST に統一する。

---

## 1. プロダクト概要

**XTRUST（エクストラスト）** は、対面会話の場に置く **オフライン AI メモデバイス**。

- 医療・保険・士業・金融など、機微情報を扱う現場向け
- クラウド送信なしで、その場で音声を **文字起こし → 論点整理 → 確認事項抽出**
- 結果は紙印刷または QR コードで顧客と共有
- 「通信しない・保存しない・ログインしない」が 3 本柱
- 「紙の安心感」と「AI の整理力」を両立する中間ソリューション

---

## 2. ページ構成（セクション一覧）

デザイン見本から踏襲する構成：

1. **Util Bar + Top Nav** — 電話番号・営業時間・ナビ
2. **Hero** — キービジュアル（人物 + 浮遊バブル）、USP
3. **Award Strip** — 実績アイコン 6 項目
4. **Logo Strip** — 導入企業ロゴ
5. **Problem** — 5 つの現場課題
6. **Solution** — 4 ステップ機能紹介
7. **Differentiation** — 3 本柱「通信しない / 保存しない / ログインしない」
8. **Compare** — クラウド SaaS / XTRUST / 手書きの比較表
9. **Effects** — 効果指標（記録削減 70% など）
10. **Industry** — 業界別タブ（保険・医療・士業・金融・教育・製造）
11. **Security** — 情シス・法務向け 7 ポイント + 提供資料
12. **Cases** — 業界別ケーススタディ
13. **Steps** — PoC 導入フロー 5 段階
14. **Pricing** — 3 層プラン（Starter / Professional / Enterprise）
15. **Final CTA** — 大型コール・トゥ・アクション
16. **Footer** — 4 列レイアウト

---

## 3. デザイン方針

| 項目 | 内容 |
|------|------|
| 配色 | ブルー基調（メイン `#1A4DFF` / ダーク `#0033CC` / ソフト `#E8EFFF`）+ アクセント `#FFD466` |
| フォント | Noto Sans JP（本文）+ Inter（数字・英字） |
| トーン | ミニマル・高級感・プロフェッショナル |
| 角丸 | 10〜16px、薄いシャドウとぼかしで奥行き |
| レイアウト | グリッド中心（3〜6 列）、見出しは中央寄せ階層化 |
| アニメ | ホバー時の `translateY(-1px)` + シャドウ変化、CTA のパルス |

ブラッシュアップで意識する点：

- 絵文字アイコン → **Lucide React** などのラインアイコンに置換し質感アップ
- セクション切り替えにスクロール連動の **Framer Motion** を控えめに導入
- ヒーローのバブルやデバイス画像に微細な視差効果
- フォームを実装し CTA のリンク切れ（`#contact`）を解消

---

## 4. 技術スタック（採用）

セールス LP として **Next.js + Tailwind CSS** を採用。重厚な CMS / 認証 / DB は不要。

| レイヤ | 採用 | 理由 |
|--------|------|------|
| フレームワーク | **Next.js 14（App Router）** | Vercel と最適連携、画像最適化、SEO（metadata API）、SSG で高速配信 |
| 言語 | **TypeScript** | 型安全、保守性 |
| スタイル | **Tailwind CSS v3** | 高速開発、デザイントークンを `tailwind.config.ts` に集約 |
| UI コンポーネント | **完全カスタム**（必要に応じて shadcn/ui を部分採用） | LP 規模なら依存を最小化したい |
| アイコン | **lucide-react** | ラインアイコンで統一感、絵文字を置換 |
| アニメ | **framer-motion** | スクロール連動を控えめに |
| フォント | **next/font**（Noto Sans JP / Inter） | サブセット化で高速、CLS 防止 |
| 画像 | **next/image** | 自動最適化、`design/` および `app/android-zero-touch/design/` から `public/` に配置 |
| フォーム送信 | 第 1 弾は **mailto:** または外部フォーム（Formspree / Tally） | LP 段階では軽量に。要件が出たら自前 API 化 |
| デプロイ | **Vercel**（GitHub 連携） | プレビューデプロイで反復が早い |
| Lint / Format | ESLint + Prettier（Next.js デフォルト） | — |

採用しないもの：

- **CMS（Contentful 等）** — 文言は当面ハードコードで十分
- **状態管理ライブラリ** — LP には不要
- **shadcn 全部入れ** — 必要な部品だけ手書き
- **i18n** — 国内向け、日本語のみ

---

## 5. ディレクトリ構成（予定）

```
xtrust/
├── design/                       # デザイン見本（参照のみ・触らない）
├── public/
│   └── images/                   # 下記アセットを配置
├── src/
│   ├── app/
│   │   ├── layout.tsx            # font / metadata / global styles
│   │   ├── page.tsx              # LP 本体（セクションを順に配置）
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/               # Header / Footer / UtilBar
│   │   └── sections/             # Hero / Problem / Solution / Pricing ...
│   ├── lib/                      # 文言・データの定数化
│   └── styles/
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

文言や効果指標、価格などはコンポーネントに直書きせず `src/lib/copy.ts` や `src/lib/pricing.ts` に集約し、後からの差し替えを容易にする。

---

## 6. 使用アセット

| 用途 | ファイル | コピー先 |
|------|---------|---------|
| ロゴ（黒） | `/Users/kaya.matsumoto/projects/watchme/app/android-zero-touch/design/logo_xtrust_black_001.svg` | `public/images/logo_xtrust_black.svg` |
| ロゴ（白・フッタ用候補） | `/Users/kaya.matsumoto/projects/watchme/app/android-zero-touch/design/logo_xtrust_white_001.png` | `public/images/logo_xtrust_white.png` |
| ヒーロー人物写真 | `/Users/kaya.matsumoto/projects/watchme/app/android-zero-touch/design/person_001.png` | `public/images/hero_person.png` |
| デバイス画像（参考） | `design/Memo - Ambient memo/assets/memo_device.png` | 必要なら配置 |

---

## 7. 進め方

1. **README レビュー（このステップ）** — 技術スタック・構成への合意
2. **プロジェクト初期化** — `create-next-app` + Tailwind + 必要パッケージ
3. **デザイントークン定義** — `tailwind.config.ts` に色・フォントを移植
4. **共通レイアウト** — Header / UtilBar / Footer
5. **セクション実装** — Hero から順に上から積み上げ（途中でユーザー確認）
6. **画像配置** — 上記アセットを `public/images/` へコピー
7. **動作確認** — `npm run dev` で localhost プレビュー
8. **Vercel デプロイ準備** — `.gitignore`、メタデータ、GitHub リポジトリ作成 → Vercel ダッシュボードで Import

---

## 8. 文言の扱い

| 種類 | 方針 |
|------|------|
| コアメッセージ（USP・3 本柱・課題提起） | **そのまま使用**（「Memo」表記は「XTRUST」に置換） |
| 価格・電話番号・会社情報・統計値 | **ダミー**で配置、`src/lib/` に定数化 |
| 導入企業ロゴ | プレースホルダ（業界カテゴリ表記のみ）に置換 |
| ケーススタディ詳細 | 仮の業界 + 仮の数値で構成、`// TODO` コメント |

---

## 9. 決定事項（着手前に確認した内容）

- ✅ 言語は **日本語のみ**（i18n 不要）
- ✅ 価格・電話番号・会社情報は **すべてダミー** で進める
- ✅ favicon / OGP は **当面スキップ**
- ✅ ロゴ・ヒーロー写真は `app/android-zero-touch/design/` から流用
- 🟡 問い合わせフォームは第 1 弾 **mailto** で実装（後日 Formspree 等への差し替えを想定）
- 🟡 デプロイは **GitHub → Vercel ダッシュボード Import**（Vercel ログインはユーザー側で実施）

---

ここまで OK であれば、プロジェクト初期化（手順 2）に進みます。
