import { CONTACTS, GROUP_COLOR } from "../data.js";
import { I } from "../icons.jsx";
import { initials } from "../format.js";
import { Badge } from "../components/ui.jsx";

export default function ContactsPage({ onAdd }) {
  return (
    <section className="card table-card">
      <div className="table-head">
        <h2 className="card-title">Contacts <span className="count">{CONTACTS.length}</span></h2>
        <div className="head-actions">
          <button type="button" className="btn btn-secondary">{I.upload} Import CSV</button>
          <button type="button" className="btn btn-primary" onClick={onAdd}>{I.plus} Add contact</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Group</th>
            <th scope="col">Last active</th>
            <th scope="col"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {CONTACTS.map((c) => (
            <tr key={c.id}>
              <td className="cell-primary">
                <div className="person">
                  <span className="person-av" style={{ "--c": GROUP_COLOR[c.group] }} aria-hidden="true">{initials(c.name)}</span>
                  <span className="cell-name">{c.name}</span>
                </div>
              </td>
              <td data-label="Email" className="cell-email">{c.email}</td>
              <td data-label="Group"><Badge label={c.group} color={GROUP_COLOR[c.group]} /></td>
              <td data-label="Last active" className="num muted">{c.active}</td>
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
    </section>
  );
}
