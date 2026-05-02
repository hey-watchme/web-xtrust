/* ===========================================================
   XTRUST LP — Sections part 2: Industry / Templates / Security / Cases / Steps / Pricing / CTA
   =========================================================== */

const Industry = () => {
  const [active, setActive] = useState(0);
  const cases = [
    { name: "保険代理店", scene: "保険相談、商品比較、契約前確認", out: ["希望条件", "比較した商品", "注意点", "次回持参物"] },
    { name: "医療・クリニック", scene: "診療説明、検査結果説明、服薬説明", out: ["症状", "検査結果", "処方内容", "次回受診目安"] },
    { name: "士業・法律相談", scene: "初回相談、事実関係整理、必要書類確認", out: ["論点", "時系列", "必要資料", "次回アクション"] },
    { name: "金融機関", scene: "資産相談、ローン相談、相続相談", out: ["相談内容", "確認事項", "リスク説明", "持ち帰りメモ"] },
    { name: "教育・研修", scene: "保護者面談、進路相談、研修振り返り", out: ["面談内容", "課題", "家庭での対応", "次回確認事項"] },
    { name: "製造・現場業務", scene: "作業指示、引き継ぎ、点検報告", out: ["指示内容", "注意点", "未対応事項", "報告メモ"] },
  ];
  const c = cases[active];
  return (
    <section id="industry" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="sec-eyebrow">Industry</div>
        <h2 className="sec-title">
          専門家と顧客のあいだに、<br/>
          <span className="accent">情報格差がある現場へ。</span>
        </h2>
        <p className="sec-sub">
          XTRUSTは、説明する側と受け取る側のあいだに専門知識・経験・記憶力の差がある業務に最適です。
        </p>

        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 32 }}>
          {cases.map((cc, i) => (
            <button key={cc.name} className={`ind-tab ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>
              {cc.name}
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: 36, display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 36, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-mute)", marginBottom: 6 }}>業界</div>
            <h3 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 14px" }}>{c.name}</h3>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-mute)", marginBottom: 6 }}>利用シーン</div>
            <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.85, margin: 0 }}>
              {c.scene}
            </p>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-mute)", marginBottom: 14 }}>
              ✓ 自動生成される出力項目
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {c.out.map((o, i) => (
                <div key={o} style={{
                  background: "var(--accent-soft)", color: "var(--accent)",
                  padding: "14px 18px", borderRadius: 10, fontWeight: 700, fontSize: 14,
                  display: "flex", alignItems: "center", gap: 10
                }}>
                  <span className="num" style={{ fontSize: 12, opacity: 0.7 }}>{String(i+1).padStart(2,"0")}</span>
                  {o}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Security = () => (
  <section style={{ padding: "100px 0", background: "var(--bg-soft)" }}>
    <div className="container">
      <div className="sec-eyebrow">Security</div>
      <h2 className="sec-title">
        情シス・法務に <span className="accent">説明しやすい設計。</span>
      </h2>
      <p className="sec-sub">
        XTRUSTは、導入担当者が社内説明しやすいよう、技術仕様・運用ルール・想定リスク・管理方法を
        パッケージ化して提供します。
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 32 }}>
        <div className="card" style={{ padding: 32 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 16 }}>
            ✓ 稟議で説明しやすい7つのポイント
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "外部クラウドに会話データを送信しない",
              "ログイン・アカウント発行が不要",
              "専用端末として用途を限定できる",
              "出力内容を紙ベースで管理できる",
              "業界別の利用範囲を定義できる",
              "PoCから段階導入できる",
              "必要に応じて「保存しない」運用が可能",
            ].map((t, i) => (
              <li key={t} style={{
                padding: "14px 0", borderBottom: i < 6 ? "1px solid var(--rule)" : "none",
                display: "grid", gridTemplateColumns: "32px 1fr", alignItems: "center"
              }}>
                <span style={{
                  width: 22, height: 22, borderRadius: "50%", background: "var(--accent)",
                  color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 800
                }}>✓</span>
                <span style={{ fontSize: 14 }}>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: "var(--ink-mute)", marginBottom: 14 }}>
            提供予定の社内説明資料パッケージ
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["📘", "情シス向けセキュリティ説明資料"],
              ["📕", "法務・コンプラ向け利用整理資料"],
              ["📗", "個人情報取り扱い方針テンプレート"],
              ["📙", "現場運用マニュアル"],
              ["📄", "稟議書サンプル"],
              ["📊", "PoC評価シート"],
            ].map(([ic, t]) => (
              <div key={t} style={{
                background: "#fff", border: "1px solid var(--rule)", borderRadius: 10,
                padding: 16, display: "flex", flexDirection: "column", gap: 10, minHeight: 120
              }}>
                <div style={{ fontSize: 28 }}>{ic}</div>
                <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.5 }}>{t}</div>
                <div style={{ fontSize: 11, color: "var(--ink-mute)", marginTop: "auto" }}>PDF / DOCX</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Cases = () => {
  const cases = [
    { tag: "保険代理店", n: "01", title: "相談後のメモ作成を自動化、説明品質を標準化",
      body: "全国展開する保険代理店で、来店相談後の記録作成と顧客向けメモ作成を効率化。新人担当者でも一定品質の説明メモを提供できる体制を構築。" },
    { tag: "クリニック", n: "02", title: "診療説明を患者向けにわかりやすく整理",
      body: "検査結果や服薬説明を患者向けの平易なメモとして紙出力。高齢患者や家族への説明補助として活用。" },
    { tag: "士業事務所", n: "03", title: "初回相談の論点整理と必要資料の確認を効率化",
      body: "「事実関係」「論点」「必要資料」「次回アクション」に分類し、相談者と専門家の認識を揃える。" },
  ];
  return (
    <section id="cases" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="sec-eyebrow">Case Studies</div>
        <h2 className="sec-title">
          導入企業で広がる、<span className="accent">現場AI活用。</span>
        </h2>
        <p className="sec-sub">※業界別モデルケース／実企業実績は別途共有</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {cases.map((c) => (
            <div key={c.n} className="card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{
                height: 140, background: "linear-gradient(135deg, #1A4DFF, #0033CC)",
                display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
                position: "relative"
              }}>
                <div className="num" style={{ fontSize: 64, fontWeight: 900, opacity: 0.2 }}>CASE {c.n}</div>
                <div style={{
                  position: "absolute", top: 14, left: 14, background: "#fff", color: "var(--accent)",
                  padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 800
                }}>{c.tag}</div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.5, margin: "0 0 10px" }}>{c.title}</h3>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.85, margin: 0 }}>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Steps = () => (
  <section style={{ padding: "100px 0", background: "var(--bg-soft)" }}>
    <div className="container">
      <div className="sec-eyebrow">Onboarding</div>
      <h2 className="sec-title">
        まずは1拠点・1業務から。<br/>
        <span className="accent">稟議しやすいPoCで開始。</span>
      </h2>
      <p className="sec-sub">
        実業務に近い環境で、外部送信なしのまま運用検証ができます。社内説明資料は各ステップで段階的に提供。
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
        {[
          ["現場ヒアリング", "対象業務・相談フロー・情報管理ルールを確認"],
          ["PoC端末設置", "1拠点・1部署に設置。クラウドなしで実業務検証"],
          ["テンプレート調整", "出力項目・表現・確認フローを現場に合わせ最適化"],
          ["社内承認・運用設計", "情シス・法務向け資料整備、運用ルール定義"],
          ["拠点展開・連携", "CRM・電子カルテ・ナレッジ基盤との連携検討"],
        ].map(([t, d], i) => (
          <div key={t} className="card" style={{ position: "relative" }}>
            <div className="step-num">0{i+1}</div>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>{t}</div>
            <div style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.7 }}>{d}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => {
  const plans = [
    { tier: "Starter", price: "29,800", target: "1拠点・小規模PoC",
      features: ["専用端末 1台", "ローカルAIメモ機能", "標準テンプレート", "紙出力機能", "運用マニュアル"], featured: false },
    { tier: "Professional", price: "79,800", target: "複数ブース・業界別利用",
      features: ["複数端末対応", "業界別テンプレート", "紙＋QR出力", "導入サポート", "セキュリティ説明資料一式"], featured: true },
    { tier: "Enterprise", price: "200,000", target: "全社展開・個別対応",
      features: ["全社展開設計", "個別セキュリティレビュー", "CRM/SFA連携", "現場研修", "専任サポート"], featured: false },
  ];
  return (
    <section id="pricing" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="sec-eyebrow">Pricing</div>
        <h2 className="sec-title">
          端末レンタル＋運用支援の <span className="accent">月額モデル</span>
        </h2>
        <p className="sec-sub">
          オプション：業界別テンプレート開発／CRM・SFA連携／個別セキュリティレビュー／現場研修／拠点展開支援
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {plans.map((p) => (
            <div key={p.tier} className={`price-card ${p.featured ? "featured" : ""}`}>
              {p.featured && <span className="badge">おすすめ</span>}
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 6 }}>
                  {p.tier.toUpperCase()}
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 900, margin: "0 0 6px" }}>{p.tier}</h3>
                <div style={{ fontSize: 13, color: "var(--ink-mute)" }}>{p.target}</div>
              </div>
              <div style={{ borderTop: "1px solid var(--rule)", paddingTop: 18 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontSize: 14, color: "var(--ink-mute)" }}>¥</span>
                  <span className="num" style={{ fontSize: 42, fontWeight: 900, lineHeight: 1 }}>{p.price}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-mute)" }}>〜 / 月</span>
                </div>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {p.features.map(f => (
                  <li key={f} style={{ fontSize: 14, display: "grid", gridTemplateColumns: "20px 1fr", gap: 6 }}>
                    <span style={{ color: "var(--accent)", fontWeight: 800 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={p.featured ? "btn btn-primary" : "btn btn-ghost"} style={{ marginTop: "auto" }}>
                このプランで相談する →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section id="contact" style={{ padding: "80px 0 100px" }}>
    <div className="container">
      <div className="cta-banner">
        <div style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.16em", color: "rgba(255,255,255,0.7)", marginBottom: 14 }}>
              GET STARTED
            </div>
            <h2 style={{ fontSize: "clamp(28px, 3.4vw, 44px)", fontWeight: 900, lineHeight: 1.4, margin: "0 0 16px" }}>
              AI導入を諦めていた現場から、<br/>
              <span style={{ borderBottom: "4px solid #fff", paddingBottom: 4 }}>安全に始める。</span>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.85, opacity: 0.9, margin: "0 0 28px" }}>
              XTRUSTは、クラウドAIの導入が難しい企業のために設計されたオフラインAIメモ端末です。
              貴社の業務・セキュリティ要件に合わせた無料相談をご利用ください。
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#" className="btn btn-orange btn-large pulse">
                社内稟議用資料をダウンロード →
              </a>
              <a href="#" className="btn btn-ghost btn-large" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.4)" }}>
                PoC導入について相談する
              </a>
            </div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 14, padding: 24, backdropFilter: "blur(8px)" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.7)", letterSpacing: "0.14em", marginBottom: 14 }}>
              ✓ 含まれる無料資料
            </div>
            {["セキュリティ概要資料", "稟議書サンプル", "PoC評価シート", "業界別テンプレート紹介"].map(t => (
              <div key={t} style={{
                padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.15)",
                fontSize: 14, fontWeight: 600
              }}>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="container" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40 }}>
      <div>
        <XLogo height={32} dark />
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 14, lineHeight: 1.8 }}>
          オフライン×紙で実現する、<br/>規制業界向けローカルAIメモ。
        </p>
      </div>
      {[
        ["Product", ["XTRUSTとは", "機能", "業界別", "テンプレート", "セキュリティ"]],
        ["Resources", ["資料DL", "稟議書サンプル", "FAQ", "サポート"]],
        ["Company", ["会社概要", "ニュース", "採用", "お問い合わせ"]]
      ].map(([t, items]) => (
        <div key={t}>
          <div style={{ fontWeight: 800, marginBottom: 14, fontSize: 13, letterSpacing: "0.1em" }}>{t}</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map(i => <li key={i}><a href="#">{i}</a></li>)}
          </ul>
        </div>
      ))}
    </div>
    <div className="container" style={{
      marginTop: 50, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.15)",
      display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12
    }}>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>© 2026 XTRUST Inc. All rights reserved.</span>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>利用規約 ／ プライバシーポリシー</span>
    </div>
  </footer>
);

const TweaksUI = () => {
  const [tw, setTweak] = useTweaks(TWEAKS_DEFAULTS);
  useEffect(() => {
    const map = {
      blue:    { a: "#1A4DFF", b: "#0033CC", soft: "#E8EFFF" },
      indigo:  { a: "#3D3DD9", b: "#2A2AB0", soft: "#EEEEFC" },
      navy:    { a: "#0E2B6B", b: "#091F4F", soft: "#E5EBF7" },
      cyan:    { a: "#0070D9", b: "#005099", soft: "#E2F0FA" },
    };
    const c = map[tw.accent] || map.blue;
    document.documentElement.style.setProperty("--accent", c.a);
    document.documentElement.style.setProperty("--accent-2", c.b);
    document.documentElement.style.setProperty("--accent-soft", c.soft);
  }, [tw.accent]);
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Visual">
        <TweakRadio label="アクセント色" value={tw.accent} onChange={v => setTweak("accent", v)}
          options={[
            { value: "blue", label: "Blue" },
            { value: "indigo", label: "Indigo" },
            { value: "navy", label: "Navy" },
            { value: "cyan", label: "Cyan" },
          ]} />
      </TweakSection>
    </TweaksPanel>
  );
};

const { UtilBar, TopNav, Hero, AwardStrip, LogoStrip, Problem, Solution, Differentiation, Compare, Effects, XLogo } = window.X;

const App = () => (
  <React.Fragment>
    <UtilBar />
    <TopNav />
    <Hero />
    <AwardStrip />
    <LogoStrip />
    <Problem />
    <Solution />
    <Differentiation />
    <Compare />
    <Effects />
    <Industry />
    <Security />
    <Cases />
    <Steps />
    <Pricing />
    <FinalCTA />
    <Footer />
    <TweaksUI />
  </React.Fragment>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
