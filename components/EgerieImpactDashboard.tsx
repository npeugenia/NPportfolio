"use client";

export default function EgerieImpactDashboard() {
  return (
    <div className="egerie-wrap">
      <div className="header">
        <span className="header-title">
          <span className="chrome-text">Egerie — Account Manager Impact</span>
        </span>
        <div className="dots">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="two-col">
        <div>
          <div className="section-head">
            <span className="section-pill pill-blue">New Business</span>
            <span className="section-title">
              <span className="chrome-text">Acquisition & growth</span>
            </span>
          </div>

          <div className="kpi-strip cols-3">
            <div className="kpi">
              <div className="kpi-label">Revenue influence</div>
              <div className="kpi-value chrome-text">170K €</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Average deal size</div>
              <div className="kpi-value chrome-text">6 500 €</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Client growth</div>
              <div className="kpi-value chrome-text">+35%</div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">
              <span className="chrome-text">Influenced deals — split</span>
            </div>
            <div className="bar-rows">
              <div className="bar-row">
                <span className="bar-lbl">SMB</span>
                <div className="bar-track">
                  <div className="bar-fill bf-blue" style={{ width: "73%" }}>
                    <span className="chrome-text">~124K €</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Strategic</span>
                <div className="bar-track">
                  <div className="bar-fill bf-amber" style={{ width: "27%", animationDelay: ".08s" }}>
                    <span className="chrome-text">~46K €</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Total</span>
                <div className="bar-track">
                  <div className="bar-fill bf-teal" style={{ width: "100%", animationDelay: ".15s" }}>
                    <span className="chrome-text">170 000 €</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div>
          <div className="section-head">
            <span className="section-pill pill-purple">Existing Business</span>
            <span className="section-title">
              <span className="chrome-text">Retention & expansion</span>
            </span>
          </div>

          <div className="kpi-strip cols-3">
            <div className="kpi">
              <div className="kpi-label">ARR managed</div>
              <div className="kpi-value chrome-text">350K €</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Expansion</div>
              <div className="kpi-value chrome-text">+80K €</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Max churn</div>
              <div className="kpi-value chrome-text">&lt; 8%</div>
            </div>
          </div>

          <div className="kpi-strip cols-2">
            <div className="kpi">
              <div className="kpi-label">Managed accounts</div>
              <div className="kpi-value chrome-text">48</div>
              <div className="kpi-sub">45 SMB · 3 Strategic</div>
            </div>
            <div className="kpi kpi-mid">
              <div className="kpi-label">Net Revenue Retention</div>
              <div className="nrr-badge">
                <span className="nrr-dot" />
                <span className="chrome-text">NRR ≈ 123%</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">
              <span className="chrome-text">Churn — never exceeded 8%</span>
            </div>
            <div className="gauge-box">
              <div className="threshold-label">threshold 8%</div>
              <div className="gauge-track">
                <div className="gauge-fill" style={{ width: "7.5%" }} />
              </div>
              <div className="threshold-line" />
            </div>
            <div className="mini-cards">
              <div className="mini-card mini-teal">
                <div className="mini-card-label">Secured ARR</div>
                <div className="mini-card-value chrome-text">~323K €</div>
                <div className="mini-card-sub">out of 350K € managed</div>
              </div>
              <div className="mini-card mini-coral">
                <div className="mini-card-label">Churned ARR (max)</div>
                <div className="mini-card-value chrome-text">~27K €</div>
                <div className="mini-card-sub">&lt; 8% of ARR</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">
              <span className="chrome-text">Expansion revenue — 80 000 €</span>
            </div>
            <div className="rev-stack">
              <div className="rev-seg bf-teal" style={{ flex: 50, borderRadius: "6px 0 0 6px", animationDelay: ".15s" }}>
                <span className="chrome-text">50K €</span>
              </div>
              <div className="rev-seg bf-purple" style={{ flex: 30, borderRadius: "0 6px 6px 0", animationDelay: ".3s" }}>
                <span className="chrome-text">30K €</span>
              </div>
            </div>
            <div>
              <div className="legend-row">
                <div className="legend-dot" style={{ background: "#10b981" }} />
                <span>Upsell licenses</span>
                <span className="legend-val">
                  <span className="chrome-text">50 000 €</span>
                </span>
              </div>
              <div className="legend-row">
                <div className="legend-dot" style={{ background: "#8b5cf6" }} />
                <span>Additional services</span>
                <span className="legend-val">
                  <span className="chrome-text">30 000 €</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Outbound Calling — Minari.ia ── */}
      <div className="call-section">
        <div className="section-head">
          <span className="section-pill pill-green">Outbound</span>
          <span className="section-title">
            <span className="chrome-text">AI-powered cold calling — Minari.ia</span>
          </span>
        </div>

        <div className="kpi-strip cols-4">
          <div className="kpi">
            <div className="kpi-label">Weekly calls</div>
            <div className="kpi-value chrome-text">750–1 000</div>
            <div className="kpi-sub">via Minari.ia</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Response rate</div>
            <div className="kpi-value chrome-text">10–12%</div>
            <div className="kpi-sub">on C-level targets</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Target persona</div>
            <div className="kpi-value chrome-text">C-Level</div>
            <div className="kpi-sub">CTO · CISO · CIO · CFO</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Multiplier</div>
            <div className="kpi-value chrome-text">×10</div>
            <div className="kpi-sub">vs manual calling</div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <span className="chrome-text">Weekly call volume vs. response</span>
          </div>
          <div className="call-visual">
            <div className="call-bar-group">
              <div className="call-bar-label">Calls / week</div>
              <div className="bar-track">
                <div className="bar-fill bf-blue" style={{ width: "100%", animationDelay: ".1s" }}>
                  <span className="chrome-text">~875 avg</span>
                </div>
              </div>
            </div>
            <div className="call-bar-group">
              <div className="call-bar-label">Responses</div>
              <div className="bar-track">
                <div className="bar-fill bf-green" style={{ width: "11%", animationDelay: ".2s" }}>
                  <span className="chrome-text">~100</span>
                </div>
              </div>
            </div>
            <div className="call-bar-group">
              <div className="call-bar-label">Qualified</div>
              <div className="bar-track">
                <div className="bar-fill bf-teal" style={{ width: "5%", animationDelay: ".3s" }}>
                  <span className="chrome-text">~10</span>
                </div>
              </div>
            </div>
          </div>
          <div className="call-footnote">
            Minari.ia enables parallel AI-assisted dialing at scale, targeting C-level decision-makers (CISO, CTO, CIO, CFO) with personalized outreach — multiplying touchpoints by 10× compared to manual calling.
          </div>
        </div>
      </div>

      <style jsx>{`
        .egerie-wrap {
          --surface: #f5f5f5;
          --surface2: #e8e8e8;
          --border: rgba(0, 0, 0, 0.08);
          --text: #1a1a1a;
          --muted: #888;
          --amber: #d4860a;
          --blue: #2b7ed8;
          --green: #4a9e1a;
          --teal: #1a9470;
          --coral: #b8462a;
          --purple: #7c5cd6;
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 12px;
          background: #ffffff;
          padding: 20px;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
        .header-title { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
        .dots { display: flex; gap: 4px; }
        .dots span { width: 5px; height: 5px; border-radius: 50%; background: var(--muted); opacity: 0.4; }
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .section-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .section-pill { font-size: 10px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; padding: 3px 10px; border-radius: 20px; }
        .pill-blue { background: rgba(79,163,232,.15); color: var(--blue); border: 1px solid rgba(79,163,232,.25); }
        .pill-purple { background: rgba(167,139,250,.15); color: var(--purple); border: 1px solid rgba(167,139,250,.25); }
        .section-title { font-size: 11px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
        .kpi-strip { display: grid; gap: 8px; margin-bottom: 10px; }
        .cols-3 { grid-template-columns: repeat(3, 1fr); }
        .cols-2 { grid-template-columns: repeat(2, 1fr); }
        .kpi { background: var(--surface2); border-radius: 6px; padding: 12px 14px; }
        .kpi-mid { display: flex; flex-direction: column; justify-content: center; gap: 6px; }
        .kpi-label { font-size: 11px; color: var(--muted); margin-bottom: 5px; }
        .kpi-value { font-size: 22px; font-weight: 300; line-height: 1; }
        .kpi-sub { font-size: 11px; color: var(--muted); margin-top: 3px; }
        .c-amber { color: var(--amber); }
        .c-blue { color: var(--blue); }
        .c-green { color: var(--green); }
        .c-teal { color: var(--teal); }
        .c-coral { color: var(--coral); }
        .c-purple { color: var(--purple); }
        .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px 20px; margin-bottom: 10px; }
        .card:last-child { margin-bottom: 0; }
        .card-title { font-size: 12px; font-weight: 500; margin-bottom: 14px; }
        .bar-rows { display: flex; flex-direction: column; gap: 9px; }
        .bar-row { display: flex; align-items: center; gap: 10px; }
        .bar-lbl { font-size: 11px; color: var(--muted); width: 60px; text-align: right; flex-shrink: 0; }
        .bar-track { flex: 1; background: var(--surface2); border-radius: 6px; height: 26px; overflow: hidden; }
        .bar-fill { height: 100%; border-radius: 6px; display: flex; align-items: center; justify-content: flex-end; padding-right: 9px; font-size: 11px; font-weight: 500; animation: grow .7s cubic-bezier(.4,0,.2,1) both; }
        @keyframes grow { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0% 0 0); } }
        .bf-blue { background: #dbeafe; color: #1e5fa0; }
        .bf-amber { background: #fef3c7; color: #92400e; }
        .bf-teal { background: #d1fae5; color: #065f46; }
        .bf-coral { background: #fee2e2; color: #991b1b; }
        .bf-green { background: #dcfce7; color: #166534; }
        .bf-purple { background: #ede9fe; color: #5b21b6; }
        .bf-gray { background: #e4e4e7; color: #71717a; }
        .foot-note { font-size: 10px; color: var(--muted); margin-top: 10px; opacity: .55; }
        .nrr-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(42,184,136,.12); border: 1px solid rgba(42,184,136,.2); border-radius: 20px; padding: 5px 12px; font-size: 14px; font-weight: 500; color: var(--teal); }
        .nrr-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--teal); }
        .gauge-box { position: relative; margin-bottom: 6px; }
        .threshold-label { position: absolute; top: -16px; left: 8%; transform: translateX(-50%); font-size: 10px; color: var(--coral); white-space: nowrap; }
        .gauge-track { width: 100%; height: 10px; background: var(--surface2); border-radius: 10px; overflow: visible; position: relative; }
        .gauge-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #34d399, #10b981); animation: grow .9s cubic-bezier(.4,0,.2,1) .2s both; }
        .threshold-line { position: absolute; top: 0; left: 8%; height: 10px; width: 2px; background: var(--coral); border-radius: 1px; }
        .mini-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
        .mini-card { border-radius: 6px; padding: 10px 12px; }
        .mini-teal { background: rgba(42,184,136,.1); border: 1px solid rgba(42,184,136,.25); }
        .mini-coral { background: rgba(201,95,58,.08); border: 1px solid rgba(201,95,58,.2); }
        .mini-card-label { font-size: 10px; color: var(--muted); margin-bottom: 4px; }
        .mini-card-value { font-size: 18px; font-weight: 400; line-height: 1; }
        .mini-card-sub { font-size: 10px; color: var(--muted); margin-top: 2px; }
        .rev-stack { display: flex; height: 34px; border-radius: 6px; overflow: hidden; gap: 2px; margin-bottom: 10px; }
        .rev-seg { display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 500; animation: grow .7s cubic-bezier(.4,0,.2,1) both; }
        .legend-row { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
        .legend-dot { width: 9px; height: 9px; border-radius: 2px; flex-shrink: 0; }
        .legend-val { margin-left: auto; font-weight: 500; color: var(--text); font-size: 12px; }
        .pill-green { background: rgba(34,197,94,.12); color: #16a34a; border: 1px solid rgba(34,197,94,.25); }
        .cols-4 { grid-template-columns: repeat(4, 1fr); }
        .call-section { margin-top: 24px; }
        .call-visual { display: flex; flex-direction: column; gap: 10px; }
        .call-bar-group { display: flex; align-items: center; gap: 10px; }
        .call-bar-label { font-size: 11px; color: var(--muted); width: 80px; text-align: right; flex-shrink: 0; }
        .call-footnote { font-size: 10px; color: var(--muted); margin-top: 12px; line-height: 1.5; opacity: 0.7; }
        @media (max-width: 980px) {
          .two-col { grid-template-columns: 1fr; }
          .cols-3 { grid-template-columns: 1fr; }
          .cols-2 { grid-template-columns: 1fr; }
          .cols-4 { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}

