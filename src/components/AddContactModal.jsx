import { useEffect, useId, useState } from "react";
import { api } from "../api.js";
import { I } from "../icons.jsx";
import { Field } from "./ui.jsx";

const GROUPS = ["Clients", "Leads", "VIP", "Newsletter"];

export default function AddContactModal({ onClose }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [group, setGroup] = useState("Clients");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const titleId = useId();
  const groupId = useId();

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !cEmail.trim()) { setErr("Add a first name and an email address."); return; }
    if (!cEmail.includes("@")) { setErr("That email address is missing an @."); return; }
    setSaving(true); setErr("");
    try {
      const data = await api("/contacts", {
        method: "POST",
        body: { first_name: firstName, last_name: lastName, email: cEmail, group_tag: group, notes },
        fallbackError: "Failed to add contact",
      });
      onClose(data.contact);
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={() => onClose(null)}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={handleAdd}
        noValidate
      >
        <div className="modal-head">
          <h2 id={titleId} className="modal-title">New contact</h2>
          <button type="button" className="icon-btn" onClick={() => onClose(null)} aria-label="Close">{I.x}</button>
        </div>
        <div className="modal-body">
          {err && <div className="alert alert-err" role="alert">{I.alert}<span>{err}</span></div>}
          <div className="grid-2">
            <Field label="First name" value={firstName} onChange={setFirstName} placeholder="John" autoFocus autoComplete="off" />
            <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Doe" autoComplete="off" />
          </div>
          <Field label="Email" type="email" value={cEmail} onChange={setCEmail} placeholder="john@example.com" autoComplete="off" />
          <div className="field">
            <label htmlFor={groupId} className="field-label">Group</label>
            <select id={groupId} className="input select" value={group} onChange={(e) => setGroup(e.target.value)}>
              {GROUPS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <Field label="Notes" value={notes} onChange={setNotes} placeholder="Optional" />
        </div>
        <div className="modal-foot">
          <button type="button" className="btn btn-secondary" onClick={() => onClose(null)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving && <span className="spinner" aria-hidden="true" />}
            {saving ? "Adding…" : "Add contact"}
          </button>
        </div>
      </form>
    </div>
  );
}
