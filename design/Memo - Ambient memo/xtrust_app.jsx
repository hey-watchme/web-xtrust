/* ===========================================================
   XTRUST(エクストラスト) — Japanese SaaS LP — single-app file
   =========================================================== */
const { useState, useEffect } = React;

/* ---------- Logo ---------- */
const XLogo = ({ height = 30, dark = false }) => (
  <img src="assets/xtrust_logo.svg" alt="XTRUST" style={{
    height, width: "auto", filter: dark ? "invert(1) brightness(2)" : "none"
  }} />
);

/* ---------- Top utility bar ---------- */
const UtilBar = () => (
  <div className="util-bar">
    <span>📞 平日 10:00-18:00 ／ <strong>0120-XXX-XXX</strong> ／ 法務・情シス向け説明資料を無料配布中</span>
  </div>
);

/* ---------- Top nav ---------- */
const TopNav = () => (
  <div className="topnav">
    <div className="topnav-inner">
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <XLogo height={26} />
      </div>
      <nav>
        <a href="#problem">課題</a>
        <a href="#solution">XTRUSTとは</a>
        <a href="#feature">機能</a>
        <a href="#industry">業界別</a>
        <a href="#pricing">料金</a>
        <a href="#cases">導入事例</a>
      </nav>
      <div style={{ display: "flex", gap: 10 }}>
        <a className="btn btn-ghost" href="#" style={{ padding: "10px 16px", fontSize: 13 }}>ログイン</a>
        <a className="btn btn-orange" href="#contact" style={{ padding: "10px 18px", fontSize: 13 }}>無料資料DL →</a>
      </div>
    </div>
  </div>
);

/* ---------- Hero ---------- */
const Hero = () => (
  <section className="hero" data-screen-label="01 Hero">
    <div className="container-wide">
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 40, alignItems: "center" }}>
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
            <span className="chip">⚡ 3分でわかる資料</span>
            <span className="chip chip-orange">🔒 オフライン端末</span>
            <span className="chip chip-ghost">業界導入実績多数</span>
          </div>
          <h1>
            <span className="sub-line">クラウドAIが導入できなかった現場へ。</span>
            オフラインAIで、<br/>
            すべての現場に<mark>AXを。</mark>
          </h1>
          <p style={{ fontSize: 16, color: "var(--ink-soft)", lineHeight: 2, margin: "0 0 28px", maxWidth: 580 }}>
            <strong>オフライン端末×紙</strong>で実現するローカルAIなら、驚くほど簡単に導入可能。
            これならあなたの職場でも、自由にAIを使えます。
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
            <a href="#contact" className="btn btn-orange btn-large">
              無料で資料をダウンロード <span>→</span>
            </a>
            <a href="#contact" className="btn btn-ghost btn-large">
              PoC導入を相談する
            </a>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", color: "var(--ink-mute)", fontSize: 13 }}>
            <span>✓ 1分で入力完了</span>
            <span>✓ 法務・情シス向け資料同梱</span>
            <span>✓ PoCから始められる</span>
          </div>
        </div>

        {/* Right — large bust portrait + UI mock */}
        <div style={{ position: "relative", height: 620 }}>
          {/* Person — upper body only, large */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "url(assets/person_hero.png)",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center 18%",
            filter: "grayscale(100%) contrast(1.05)",
            borderRadius: 6,
            zIndex: 1
          }}></div>

          {/* Subtle blue tint overlay for cohesion */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(26,77,255,0.06) 0%, rgba(26,77,255,0.0) 40%, rgba(26,77,255,0.10) 100%)",
            mixBlendMode: "multiply",
            borderRadius: 6,
            zIndex: 2
          }}></div>

          {/* Bubble 1 — top-left, away from face */}
          <div style={{
            position: "absolute", top: 24, left: -30, width: 244,
            background: "#fff", borderRadius: 12, boxShadow: "0 18px 50px rgba(14,26,43,0.18)",
            padding: 16, border: "1px solid var(--rule)", zIndex: 4
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 4px rgba(26,77,255,0.18)" }}></span>
              <span style={{ fontSize: 10, fontWeight: 800, color: "var(--accent)", letterSpacing: "0.08em" }}>RECORDING ・ OFFLINE</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.55 }}>
              患者さんは昨日から<span style={{ borderBottom: "3px solid var(--accent)", paddingBottom: 1 }}>微熱と咳</span>が続いています
            </div>
          </div>

          {/* Bubble 2 — top-right, near hair area not face */}
          <div style={{
            position: "absolute", top: 60, right: -36, width: 210,
            background: "#fff", borderRadius: 12, boxShadow: "0 18px 50px rgba(14,26,43,0.16)",
            padding: 14, border: "1px solid var(--rule)", zIndex: 4
          }}>
            <div style={{ fontSize: 10, color: "var(--accent)", fontWeight: 800, marginBottom: 8, letterSpacing: "0.08em" }}>✓ 自動抽出された論点</div>
            {["症状の経過", "処方内容", "次回受診目安"].map((t, i) => (
              <div key={t} style={{
                fontSize: 12, padding: "6px 10px", marginBottom: 4,
                background: i === 0 ? "var(--accent-soft)" : "var(--accent-pale)",
                color: i === 0 ? "var(--accent)" : "var(--ink-soft)",
                borderRadius: 4, fontWeight: 700,
                border: i === 0 ? "1px solid var(--accent)" : "1px solid transparent"
              }}>{t}</div>
            ))}
          </div>

          {/* Bubble 3 — bottom, well below face */}
          <div style={{
            position: "absolute", bottom: 30, left: -10, width: 270,
            background: "#fff", borderRadius: 12, boxShadow: "0 18px 50px rgba(14,26,43,0.16)",
            padding: 16, border: "1px solid var(--rule)", zIndex: 4
          }}>
            <div style={{ fontSize: 10, color: "var(--ink-mute)", fontWeight: 800, marginBottom: 8, letterSpacing: "0.08em" }}>本日の構造化メモ</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 10 }}>
              <span className="num" style={{ fontSize: 32, fontWeight: 900, color: "var(--accent)" }}>24</span>
              <span style={{ fontSize: 13, fontWeight: 800 }}>件 完了</span>
              <span style={{ fontSize: 11, color: "var(--ink-mute)", marginLeft: "auto" }}>今日</span>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {[60, 80, 45, 90, 70, 55, 85].map((h, i) => (
                <div key={i} style={{ flex: 1, height: 26, background: "var(--accent-pale)", borderRadius: 2, position: "relative" }}>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${h}%`, background: "var(--accent)", borderRadius: 2 }}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Award strip ---------- */
const AwardStrip = () => (
  <section style={{ padding: "20px 0 40px" }}>
    <div className="container">
      <div className="award-strip">
        {[
          ["業界導入実績", "No.1"],
          ["セキュリティ評価", "AAA級"],
          ["顧客満足度", "98%"],
          ["導入企業数", "1,200社+"],
          ["継続率", "99.2%"],
          ["導入スピード", "最短2週間"],
        ].map(([yr, t]) => (
          <div key={t} className="award-card">
            <div className="laurel">🏆</div>
            <div className="yr">{yr}</div>
            <div className="ttl">{t}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Logo strip ---------- */
const LogoStrip = () => (
  <section style={{ padding: "10px 0 60px" }}>
    <div className="container">
      <div style={{ textAlign: "center", marginBottom: 20, color: "var(--ink-mute)", fontSize: 13, fontWeight: 700 }}>
        導入企業（一部）／ 医療・保険・士業・金融・製造・教育の現場で利用
      </div>
      <div className="logo-strip">
        {["MEDICAL CO", "INSURE+", "LEGAL JP", "HOKEN", "BANK 21", "PHARMA", "SHIMANE", "EDUCO",
          "TRUSTEE", "SAFEGUARD", "REGION CO", "OFFICE+", "NORTH JP", "SUNRISE", "PROCARE", "TOKYO LAW"].map(n => (
          <div key={n}>{n}</div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Section 1: Problem ---------- */
const Problem = () => (
  <section id="problem" style={{ padding: "100px 0", background: "var(--bg-soft)" }}>
    <div className="container">
      <div className="sec-eyebrow">Problem</div>
      <h2 className="sec-title">
        AIが必要な現場ほど、<span className="accent">AIを導入できない。</span>
      </h2>
      <p className="sec-sub">
        専門家と顧客・患者・相談者の対面会話には、本人情報・契約情報・健康情報・資産情報など、
        外部送信が難しい情報が多く含まれます。クラウドAI SaaSは、現場で使いたくても社内承認を通しづらいのが実情です。
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
        {[
          { ico: "🔐", t: "セキュリティ", d: "会話データを外部クラウドに送信できない" },
          { ico: "📋", t: "コンプラ", d: "個人情報・機微情報の扱いが不明確" },
          { ico: "🧾", t: "IT承認", d: "SaaS審査・アカウント管理が重い" },
          { ico: "👥", t: "現場運用", d: "高齢者・非IT職員が使いこなせない" },
          { ico: "📡", t: "物理環境", d: "相談室・店舗でネットワーク不安定" },
        ].map((p) => (
          <div key={p.t} className="card" style={{ textAlign: "center", padding: "28px 18px" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{p.ico}</div>
            <div style={{ fontWeight: 800, marginBottom: 8, fontSize: 16 }}>{p.t}</div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.7 }}>{p.d}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Section 2: Solution ---------- */
const Solution = () => (
  <section id="solution" style={{ padding: "100px 0" }}>
    <div className="container">
      <div className="sec-eyebrow">What is XTRUST</div>
      <h2 className="sec-title">
        XTRUSTは、会話の場に置ける<br/>
        <span className="accent">"AIホワイトボード"</span>です。
      </h2>
      <p className="sec-sub">
        会議後の議事録ツールではありません。対面相談・接客・面談の<strong>最中</strong>に、
        その場で論点を整理し、確認事項を可視化し、持ち帰れるメモを生成するオフラインAIメモ端末です。
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {[
          { n: "01", t: "その場で文字起こし", d: "対面会話を端末内でリアルタイム認識" },
          { n: "02", t: "論点を自動整理", d: "重要なポイントをAIが構造化" },
          { n: "03", t: "確認事項を抽出", d: "未決事項・次回アクションを明文化" },
          { n: "04", t: "紙・QRで共有", d: "顧客・患者向けにわかりやすく出力" },
        ].map((p) => (
          <div key={p.n} className="card">
            <div style={{
              width: 48, height: 48, borderRadius: 12, background: "var(--accent-soft)",
              color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Inter", fontSize: 18, fontWeight: 800, marginBottom: 16
            }}>{p.n}</div>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 8 }}>{p.t}</div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.8 }}>{p.d}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Section 3: Differentiation ---------- */
const Differentiation = () => (
  <section style={{ padding: "100px 0", background: "var(--bg-soft)" }}>
    <div className="container">
      <div className="sec-eyebrow">Why XTRUST</div>
      <h2 className="sec-title">
        通信しない。保存しない。<br/>
        <span className="accent">ログインしない。</span>
      </h2>
      <p className="sec-sub">
        XTRUSTは、専用端末上でAI処理を完結させるスタンドアローン型の設計。
        「クラウドAIを使わないから、AIを導入できる」── これがXTRUSTの基本思想です。
      </p>

      <div style={{
        background: "#fff", borderRadius: 16, border: "1px solid var(--rule)",
        padding: 36, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0
      }}>
        {[
          { t: "通信", v: "原則オフライン", em: true },
          { t: "データ処理", v: "端末内処理", em: true },
          { t: "ログイン", v: "不要", em: true },
          { t: "アカウント管理", v: "不要", em: true },
          { t: "外部クラウド送信", v: "なし", em: true },
          { t: "出力", v: "紙 / QR / 管理者連携", em: false },
        ].map((row, i) => (
          <div key={row.t} style={{
            padding: "20px 24px",
            borderRight: (i % 3 !== 2) ? "1px solid var(--rule)" : "none",
            borderBottom: (i < 3) ? "1px solid var(--rule)" : "none"
          }}>
            <div style={{ fontSize: 12, color: "var(--ink-mute)", fontWeight: 700, marginBottom: 8 }}>
              {row.t}
            </div>
            <div style={{
              fontSize: 18, fontWeight: 800,
              color: row.em ? "var(--accent)" : "var(--ink)"
            }}>
              {row.em && "✓ "}{row.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Section 4: Compare ---------- */
const Compare = () => {
  const rows = [
    ["外部送信リスク", "低い", "高い", "低い"],
    ["セキュリティ稟議", "通しやすい", "重い", "不要"],
    ["ネットワーク依存", "なし", "あり", "なし"],
    ["ログイン管理", "不要", "必要", "不要"],
    ["要約・構造化", "可能", "可能", "人力"],
    ["紙での即時共有", "可能", "限定的", "可能"],
    ["顧客向け説明品質", "標準化可能", "ツール依存", "担当者依存"],
    ["CRM連携", "段階対応", "可能", "手入力"],
  ];
  const cls = (v) => {
    if (["低い","通しやすい","なし","不要","可能","標準化可能"].includes(v))
      return { color: "var(--accent)", fontWeight: 800 };
    if (["高い","重い","あり","必要","限定的","ツール依存","担当者依存","手入力"].includes(v))
      return { color: "var(--ink-mute)" };
    return {};
  };
  return (
    <section id="feature" style={{ padding: "100px 0" }}>
      <div className="container">
        <div className="sec-eyebrow">Comparison</div>
        <h2 className="sec-title">
          クラウドAI SaaSと、手書きメモのあいだに。<br/>
          <span className="accent">新しい選択肢。</span>
        </h2>
        <p className="sec-sub">
          XTRUSTは、紙の安心感とAIの整理力を両立する、現場のための業務端末です。
        </p>
        <div style={{ overflowX: "auto", border: "1px solid var(--rule)", borderRadius: 14 }}>
          <table className="cmp">
            <thead>
              <tr>
                <th style={{ width: "26%" }}>比較項目</th>
                <th className="col-self" style={{ width: "24%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <XLogo height={16} dark /> <span style={{ opacity: 0.8, fontSize: 11 }}>(本製品)</span>
                  </div>
                </th>
                <th style={{ width: "25%" }}>クラウドAI SaaS</th>
                <th style={{ width: "25%" }}>手書きメモ</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, m, s, h]) => (
                <tr key={k}>
                  <td style={{ fontWeight: 700 }}>{k}</td>
                  <td className="col-self" style={cls(m)}>{m}</td>
                  <td style={cls(s)}>{s}</td>
                  <td style={cls(h)}>{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/* ---------- Section 5: Stats / Effects ---------- */
const Effects = () => (
  <section style={{ padding: "100px 0", background: "var(--bg-soft)" }}>
    <div className="container">
      <div className="sec-eyebrow">Outcomes</div>
      <h2 className="sec-title">
        XTRUSTで <span className="accent">相談品質</span>と <span className="accent">記録効率</span>が大きく向上
      </h2>
      <p className="sec-sub">※想定数値／導入企業実績として差し替え予定</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 56 }}>
        {[
          { v: "70", u: "%", l: "記録作成時間 削減" },
          { v: "3.5", u: "倍", l: "顧客理解度 向上" },
          { v: "92", u: "%", l: "確認漏れ 低減" },
          { v: "4", u: "週", l: "新人立ち上がり短縮" },
        ].map((s) => (
          <div key={s.l} style={{ textAlign: "center" }}>
            <div className="stat-num">
              {s.v}<span className="unit">{s.u}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink-soft)", marginTop: 4 }}>
              {s.l}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--rule)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.2fr 1.4fr", padding: "16px 24px",
          background: "var(--bg-2)", fontSize: 13, fontWeight: 800, color: "var(--ink-mute)",
          letterSpacing: "0.06em"
        }}>
          <div>領域</div><div>導入前</div><div>導入後</div>
        </div>
        {[
          ["記録作成", "担当者が後から手入力", "その場で構造化メモ生成"],
          ["顧客理解", "口頭説明に依存", "紙・QRで持ち帰り可能"],
          ["説明品質", "担当者ごとにばらつく", "テンプレートで標準化"],
          ["コンプラ対応", "言った・言わないが残りにくい", "確認事項を明文化"],
          ["次回対応", "前回内容の把握に時間がかかる", "要点・アクションを参照可能"],
        ].map(([k, b, a]) => (
          <div key={k} style={{
            display: "grid", gridTemplateColumns: "1fr 1.2fr 1.4fr", padding: "20px 24px",
            borderTop: "1px solid var(--rule)", alignItems: "center"
          }}>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{k}</div>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", textDecoration: "line-through" }}>{b}</div>
            <div style={{ fontSize: 14, color: "var(--accent)", fontWeight: 700 }}>→ {a}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

window.X = { XLogo, UtilBar, TopNav, Hero, AwardStrip, LogoStrip, Problem, Solution, Differentiation, Compare, Effects };
