import { CHART_DATA, CHART_LABELS } from "../data.js";

const STATS = [
  { label: "Emails sent", value: "29,903", change: "+12.4%", up: true },
  { label: "Open rate", value: "38.2%", change: "+3.1%", up: true },
  { label: "Click rate", value: "9.4%", change: "+1.2%", up: true },
  { label: "Contacts", value: "4,219", change: "+48 new", up: true },
];

const ACTIVITY = [
  { text: '"Black Friday Mega Sale" sent to 12,840 contacts', time: "2h ago", color: "var(--ok)" },
  { text: '5,462 contacts opened "Black Friday Mega Sale"', time: "1h ago", color: "var(--cobalt)" },
  { text: '7 emails bounced from "Weekly Product Digest"', time: "4h ago", color: "var(--err)" },
  { text: '"Year-End Review 2026" scheduled for May 30', time: "Yesterday", color: "var(--warn)" },
];

export default function DashboardPage() {
  const max = Math.max(...CHART_DATA);
  const total = CHART_DATA.reduce((a, b) => a + b, 0);
  const last = CHART_DATA.length - 1;

  return (
    <>
      <section className="card ledger" aria-label="Totals">
        {STATS.map((s) => (
          <div className="ledger-cell" key={s.label}>
            <p className="ledger-label">{s.label}</p>
            <p className="ledger-value">{s.value}</p>
            <p className={`ledger-change ${s.up ? "" : "down"}`}>{s.up ? "▲" : "▼"} {s.change}</p>
          </div>
        ))}
      </section>

      <div className="dash-grid">
        <section className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Send volume</h2>
              <p className="card-sub">Last 7 days</p>
            </div>
            <p className="card-figure">{total.toLocaleString()}</p>
          </div>
          <div
            className="bars"
            role="img"
            aria-label={`Emails sent per day: ${CHART_LABELS.map((l, i) => `${l} ${CHART_DATA[i]}`).join(", ")}`}
          >
            {CHART_DATA.map((v, i) => (
              <div key={CHART_LABELS[i]} className={`bar-col ${i === last ? "is-latest" : ""}`}>
                <div className="bar-track">
                  <span className="bar-val">{v}</span>
                  <div className="bar" style={{ height: `${(v / max) * 100}%`, "--i": i }} />
                </div>
                <span className="bar-label">{CHART_LABELS[i]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2 className="card-title">Recent activity</h2></div>
          <ul className="activity">
            {ACTIVITY.map((a) => (
              <li key={a.text}>
                <span className="act-dot" style={{ "--c": a.color }} aria-hidden="true" />
                <p className="act-text">{a.text}</p>
                <span className="act-time">{a.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
