export const hero = {
  eyebrow: "オフライン専用 AIメモデバイス",
  title: "会話の場に置ける、\n“AIホワイトボード”。",
  sub: "通信しない。保存しない。ログインしない。\n機微情報を扱う現場のための、新しいスタンダード。",
  bullets: [
    "音声をその場で文字起こし",
    "論点と確認事項を自動整理",
    "結果は紙またはQRコードで共有",
  ],
  primaryCta: { label: "資料請求はこちら", href: "#contact" },
  secondaryCta: { label: "PoCを相談する", href: "#contact" },
  bubbles: [
    { label: "通信ゼロ", value: "0 packets" },
    { label: "音声保持時間", value: "0 sec" },
    { label: "ログイン", value: "不要" },
  ],
} as const;

export const awards = [
  { value: "業界 No.1", label: "オフライン議事録" },
  { value: "AAA", label: "セキュリティ評価" },
  { value: "ISO 27001", label: "情報セキュリティ" },
  { value: "Pマーク", label: "個人情報保護" },
  { value: "120社+", label: "導入実績" },
  { value: "98%", label: "継続率" },
] as const;

export const logos = [
  "東京中央病院",
  "三井ライフ保険",
  "丸の内法律事務所",
  "中央信託銀行",
  "あおぞら税理士法人",
  "メディカルケア東京",
  "未来建設",
  "アカデミア進学塾",
] as const;

export const problems = [
  {
    title: "セキュリティリスク",
    body: "クラウドAIは便利だが、患者・顧客情報を社外サーバへ送信するのは難しい。",
  },
  {
    title: "コンプライアンス",
    body: "業界規制で録音・保存に制約があり、議事録ツールがそもそも導入できない。",
  },
  {
    title: "情シス承認",
    body: "新サービスのSOC2やDPA確認に半年以上、結局現場には届かない。",
  },
  {
    title: "現場運用",
    body: "PCを開いてログインしてアプリを起動。会話に集中できない。",
  },
  {
    title: "物理環境",
    body: "応接室に通信機器を置けない。出張先では電波も心配。",
  },
] as const;

export const solutions = [
  {
    step: "01",
    title: "高精度な文字起こし",
    body: "デバイス内のローカルASRが、日本語の専門用語や敬語表現も逃さず文字化。",
  },
  {
    step: "02",
    title: "論点の自動整理",
    body: "会話を構造化し、論点・決定事項・宿題に自動で振り分け。",
  },
  {
    step: "03",
    title: "確認事項の抽出",
    body: "顧客との合意事項・次回までの宿題・添付すべき資料を自動でリストアップ。",
  },
  {
    step: "04",
    title: "紙またはQRで共有",
    body: "USB-Cプリンタで即印刷、またはQRコードで顧客のスマホに直接転送。",
  },
] as const;

export const differentiators = [
  {
    title: "通信しない",
    body: "Wi-Fi も 4G も搭載しない設計。物理的にデータが外に出ない。",
    icon: "wifi-off",
  },
  {
    title: "保存しない",
    body: "音声データは処理後に即時破棄。ストレージにも残りません。",
    icon: "trash-2",
  },
  {
    title: "ログインしない",
    body: "電源を入れて置くだけ。アカウント発行も認証も不要。",
    icon: "key-round",
  },
] as const;

export const compareRows = [
  { label: "音声データの送信先", saas: "クラウドサーバ", xtrust: "なし（端末内のみ）", paper: "なし" },
  { label: "音声データの保存", saas: "数日〜数年", xtrust: "0秒（即時破棄）", paper: "なし" },
  { label: "情シス承認", saas: "DPA・SOC2 確認必須", xtrust: "デバイス購入のみ", paper: "不要" },
  { label: "現場の操作", saas: "ログイン・録音開始", xtrust: "電源を入れて置く", paper: "手書き" },
  { label: "議事録の構造化", saas: "あり", xtrust: "あり", paper: "なし" },
  { label: "顧客への共有", saas: "メール／URL", xtrust: "紙 または QR", paper: "コピー渡し" },
] as const;

export const effects = [
  { value: "70%", label: "記録作業の削減", body: "面談後の議事録作成が大幅に短縮。" },
  { value: "3.5×", label: "顧客理解度UP", body: "会話に集中でき、ニーズの把握精度が向上。" },
  { value: "0件", label: "情報漏洩インシデント", body: "通信を断つ設計で、流出リスクを根絶。" },
  { value: "2週間", label: "PoC開始までの期間", body: "情シス審査ゼロで、すぐに現場検証可能。" },
] as const;

export const industries = [
  {
    key: "insurance",
    label: "保険",
    title: "保険代理店・募集人の面談記録",
    body: "意向把握・適合性確認・重要事項説明の記録を自動化。コンプラ部門への提出書類も即生成。",
    outputs: ["意向把握シート", "適合性確認メモ", "次回フォロー事項"],
  },
  {
    key: "medical",
    label: "医療",
    title: "診療・カウンセリングの記録",
    body: "問診・カウンセリング・服薬指導の会話を構造化。電子カルテへの転記負荷を軽減。",
    outputs: ["主訴・既往歴", "治療方針", "次回予約事項"],
  },
  {
    key: "legal",
    label: "士業",
    title: "弁護士・税理士の相談記録",
    body: "守秘義務の高い相談内容を、外部に一切出さずに整理。相談メモは紙で依頼者にお渡し。",
    outputs: ["相談要旨", "争点整理", "依頼者への確認事項"],
  },
  {
    key: "finance",
    label: "金融",
    title: "プライベートバンキング面談",
    body: "富裕層顧客との面談メモを構造化。本人確認・適合性原則のチェックリストも自動生成。",
    outputs: ["面談サマリ", "提案商品", "次回宿題"],
  },
  {
    key: "education",
    label: "教育",
    title: "進路・三者面談の記録",
    body: "保護者・生徒・教員の三者面談を整理。個人情報を外部送信せず校内で完結。",
    outputs: ["生徒の希望", "保護者の懸念", "次回までの目標"],
  },
  {
    key: "manufacturing",
    label: "製造",
    title: "技術ヒアリング・PJ会議",
    body: "図面前のヒアリング、品質会議の議事録を即時生成。図面・知財情報も社外に出ない。",
    outputs: ["要件メモ", "決定事項", "宿題リスト"],
  },
] as const;

export const securityPoints = [
  { title: "通信モジュール非搭載", body: "Wi-Fi / 4G / Bluetooth を物理的に持たないSKUを選択可能。" },
  { title: "音声の即時破棄", body: "処理完了後、音声バッファをゼロクリア。ストレージにも書き込まない。" },
  { title: "本体内処理のみ", body: "全ての音声認識・要約処理がデバイス内で完結。" },
  { title: "ログ最小化", body: "個人特定可能な情報を含むログは生成しない設計。" },
  { title: "起動時整合性検証", body: "セキュアブートで改ざんされたファームウェアでは起動しない。" },
  { title: "物理セキュリティ", body: "USBポート封印・Kensingtonロック対応。" },
  { title: "監査ログ提供", body: "情シス向けにアクセス・更新ログをCSVで提供（任意）。" },
] as const;

export const cases = [
  {
    industry: "保険代理店",
    title: "面談記録の作成時間を 75% 削減",
    body: "意向把握シートの転記が自動化され、募集人 1 人あたり週 4 時間の業務削減を実現。",
  },
  {
    industry: "クリニック",
    title: "電子カルテへの転記負荷が大幅減",
    body: "問診メモが構造化されるため、医師・看護師の事務作業時間が半減。",
  },
  {
    industry: "法律事務所",
    title: "相談メモの守秘性を担保しつつ整理",
    body: "外部送信なしで相談メモを構造化。依頼者への安心感も向上し、新規受任が増加。",
  },
] as const;

export const steps = [
  { num: "01", title: "オンライン相談", body: "現場の課題と運用シーンをヒアリング（30 分）。" },
  { num: "02", title: "デモ機貸し出し", body: "実機を 2 週間お試し。情シス審査は不要。" },
  { num: "03", title: "PoC 設計", body: "成功指標と評価方法を一緒に設計します。" },
  { num: "04", title: "現場 PoC", body: "実際の業務に組み込んで効果を検証（1 ヶ月）。" },
  { num: "05", title: "本導入", body: "プラン選定・初期設定・運用開始までを伴走。" },
] as const;

export const finalCta = {
  title: "AIが必要な現場ほど、AIを導入できなかった。",
  sub: "XTRUSTは、その矛盾を解く専用デバイスです。\nまずは資料請求かオンラインデモから。",
  primary: { label: "資料請求はこちら", href: "#contact" },
  secondary: { label: "30分オンラインデモ", href: "#contact" },
} as const;
