import { CAMPAIGNS } from "../data.js";

const METRICS = [
  { label: "Delivery rate", value: "98.7%", sub: "Industry average is 95%", color: "var(--ok)" },
  { label: "Bounce rate", value: "1.3%", sub: "Hard 0.4% · Soft 0.9%", color: "var(--err)" },
  { label: "Unsubscribes", value: "0.12%", sub: "Below average", color: "var(--warn)" },
  { label: "Spam reports", value: "0.01%", sub: "Excellent", color: "var(--cobalt)" },
];

export default function AnalyticsPage() {
  const top = CAMPAIGNS.filter((c) => c.openRate > 0).sort((a, b) => b.openRate - a.openRate).slice(0, 4);

  return (
    <>
      <section className="metric-grid" aria-label="Deliverability">
        {METRICS.map((m) => (
          <div key={m.label} className="card metric" style={{ "--c": m.color }}>
            <p className="ledger-label">{m.label}</p>
            <p className="metric-value">{m.value}</p>
            <p className="metric-sub">{m.sub}</p>
          </div>
        ))}
      </section>

      <section className="card">
        <div className="card-head">
          <div>
            <h2 className="card-title">Top campaigns</h2>
            <p className="card-sub">Ranked by open rate</p>
          </div>
        </div>
        <ol className="rank-list">
          {top.map((c, i) => (
            <li key={c.id} className="rank-row">
              <span className="rank-num" aria-hidden="true">{i + 1}</span>
              <div className="rank-body">
                <div className="rank-line">
                  <span className="rank-name">{c.name}</span>
                  <span className="rank-sent">{c.sent.toLocaleString()} sent</span>
                </div>
                <div className="rbar">
                  <span className="rbar-label">Opened</span>
                  <span className="rbar-track"><span className="rbar-fill" style={{ width: `${c.openRate}%` }} /></span>
                  <span className="rbar-val">{c.openRate}%</span>
                </div>
                <div className="rbar">
                  <span className="rbar-label">Clicked</span>
                  <span className="rbar-track"><span className="rbar-fill click" style={{ width: `${c.clickRate}%` }} /></span>
                  <span className="rbar-val">{c.clickRate}%</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
