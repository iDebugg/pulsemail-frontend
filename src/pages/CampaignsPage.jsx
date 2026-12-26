import { useState } from "react";
import { CAMPAIGNS, STATUS_COLOR } from "../data.js";
import { I } from "../icons.jsx";
import { Badge } from "../components/ui.jsx";

const FILTERS = ["All", "Live", "Scheduled", "Paused"];

export default function CampaignsPage() {
  const [filter, setFilter] = useState("All");
  const rows = filter === "All" ? CAMPAIGNS : CAMPAIGNS.filter((c) => c.status === filter);

  return (
    <section className="card table-card">
      <div className="table-head">
        <h2 className="card-title">Campaigns <span className="count">{rows.length}</span></h2>
        <div className="chips" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="empty">No {filter.toLowerCase()} campaigns right now.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Campaign</th>
              <th scope="col">Type</th>
              <th scope="col">Status</th>
              <th scope="col">Sent</th>
              <th scope="col">Open rate</th>
              <th scope="col">Click rate</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td className="cell-primary">
                  <div className="cell-name">{c.name}</div>
                  <div className="cell-meta">{c.date}</div>
                </td>
                <td data-label="Type">{c.type}</td>
                <td data-label="Status"><Badge label={c.status} color={STATUS_COLOR[c.status]} dot={c.status === "Live"} /></td>
                <td data-label="Sent" className="num">{c.sent > 0 ? c.sent.toLocaleString() : <span className="muted">—</span>}</td>
                <td data-label="Open rate">
                  {c.openRate > 0 ? (
                    <div className="meter">
                      <span className="meter-track"><span className="meter-fill" style={{ width: `${c.openRate}%` }} /></span>
                      <span className="num">{c.openRate}%</span>
                    </div>
                  ) : <span className="muted">—</span>}
                </td>
                <td data-label="Click rate" className="num">{c.clickRate > 0 ? `${c.clickRate}%` : <span className="muted">—</span>}</td>
                <td className="cell-actions">
                  <div className="row-actions">
                    <button type="button" className="icon-btn" aria-label={`Edit ${c.name}`}>{I.edit}</button>
                    <button type="button" className="icon-btn danger" aria-label={`Delete ${c.name}`}>{I.trash}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
