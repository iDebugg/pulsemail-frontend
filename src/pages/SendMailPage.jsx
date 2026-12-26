import { useCallback, useId, useState } from "react";
import { EMAIL_TEMPLATES } from "../data.js";
import { I } from "../icons.jsx";
import { api } from "../api.js";
import { useToast } from "../hooks.js";
import { postmarkDate } from "../format.js";
import { Field, Postmark, Stamp, Toast } from "../components/ui.jsx";
import LivePreview from "../components/LivePreview.jsx";

const DEFAULT_FROM = "hello@supportpulsemail.online";

function LineInput({ id, label, value, onChange, error, placeholder, className = "", ...rest }) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className={`line-field ${error ? "has-error" : ""}`}>
      <input
        id={inputId}
        className={`line-input ${className}`}
        aria-label={label}
        placeholder={placeholder ?? label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-err` : undefined}
        {...rest}
      />
      {error && <p id={`${inputId}-err`} className="field-error">{error}</p>}
    </div>
  );
}

export default function SendMailPage({ user }) {
  const [selected, setSelected] = useState("welcome");
  const [previewMode, setPreviewMode] = useState("desktop");
  const [view, setView] = useState("write");
  const [toast, showToast] = useToast();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);
  const [errors, setErrors] = useState({});
  const [drafts, setDrafts] = useState([]);
  const [scheduleDate, setScheduleDate] = useState("");
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const ids = { to: useId(), subject: useId(), body: useId(), color: useId(), schedule: useId(), cc: useId(), bcc: useId() };

  const [form, setForm] = useState(() => {
    const tpl = EMAIL_TEMPLATES.find((t) => t.id === "welcome");
    return {
      senderName: user?.name || "PulseMail Support",
      fromEmail: DEFAULT_FROM,
      to: "",
      cc: "",
      bcc: "",
      subject: tpl.subject,
      firstName: "Jessica",
      brandColor: "#008CFF",
      body: tpl.body,
      cta: tpl.cta,
      support: user?.email || "support@pulsemail.io",
    };
  });

  const selectTemplate = useCallback((id) => {
    const t = EMAIL_TEMPLATES.find((x) => x.id === id);
    setSelected(id);
    setSent(null);
    setErrors({});
    setForm((prev) => ({ ...prev, subject: t.subject, body: t.body, cta: t.cta, support: t.support }));
    showToast(`Template loaded: ${t.name}`);
  }, [showToast]);

  const validate = () => {
    const errs = {};
    if (!form.to.trim()) errs.to = "Add at least one recipient.";
    if (!form.subject.trim()) errs.subject = "Add a subject line.";
    if (!form.body.trim()) errs.body = "Write a message before sending.";
    if (!form.senderName.trim()) errs.senderName = "Add a sender name.";
    if (!form.fromEmail.trim() || !form.fromEmail.includes("@")) errs.fromEmail = "Use a full email address.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSend = async () => {
    if (!validate()) {
      setView("write");
      showToast("Fix the highlighted fields, then send again.", "error");
      return;
    }
    setSending(true);
    setErrors({});
    try {
      const data = await api("/email/send", {
        method: "POST",
        fallbackError: "Failed to send",
        body: {
          to: form.to,
          cc: form.cc,
          bcc: form.bcc,
          subject: form.subject,
          body: form.body,
          senderName: form.senderName,
          fromEmail: form.fromEmail,
          cta: form.cta,
          brandColor: form.brandColor,
          firstName: form.firstName,
          support: form.support,
        },
      });
      setSent(postmarkDate());
      showToast(data.message || `Email sent to ${form.to}`);
      setTimeout(() => setSent(null), 5000);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSending(false);
    }
  };

  const handleDraft = () => {
    const draft = { ...form, id: Date.now(), template: selected, savedAt: new Date().toLocaleTimeString() };
    setDrafts((prev) => [...prev, draft]);
    showToast(`Draft saved at ${draft.savedAt}`);
  };

  const handleSchedule = () => {
    if (!validate()) { showToast("Fix the highlighted fields, then schedule again.", "error"); return; }
    if (!scheduleDate) { showToast("Pick a date and time first.", "error"); return; }
    showToast(`Scheduled for ${new Date(scheduleDate).toLocaleString()}`);
  };

  const upd = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => { const n = { ...prev }; delete n[k]; return n; });
  };

  const ccOpen = showCc || form.cc;
  const bccOpen = showBcc || form.bcc;

  return (
    <>
      {/* Templates as stamps */}
      <section className="tpl-strip" aria-labelledby="tpl-title">
        <div className="section-head">
          <h2 id="tpl-title" className="section-title">Templates</h2>
          <p className="section-note">Choosing one replaces the subject, message, button and support contact.</p>
        </div>
        <div className="tpl-row">
          {EMAIL_TEMPLATES.map((t) => {
            const active = selected === t.id;
            return (
              <Stamp key={t.id} as="button" type="button" color={t.catColor} className="tpl-stamp" aria-pressed={active} onClick={() => selectTemplate(t.id)}>
                <span className="tpl-top">
                  <span className="tpl-icon" aria-hidden="true">{t.icon}</span>
                  <span className="tpl-cat">{t.category}</span>
                </span>
                <span className="tpl-name">{t.name}</span>
                {active && <span className="tpl-mark" aria-hidden="true">In use</span>}
              </Stamp>
            );
          })}
        </div>
      </section>

      <div className="seg seg-wide view-switch" role="group" aria-label="Show">
        <button type="button" aria-pressed={view === "write"} onClick={() => setView("write")}>{I.pen} Write</button>
        <button type="button" aria-pressed={view === "preview"} onClick={() => setView("preview")}>{I.eye} Preview</button>
      </div>

      <div className="compose-grid">
        {/* Compose */}
        <div className={`pane ${view === "write" ? "is-active" : ""}`}>
          <div className="card compose-card">
            {sending && (
              <div className="overlay">
                <div className="overlay-inner">
                  <span className="spinner spinner-lg" aria-hidden="true" />
                  <p className="overlay-title">Sending…</p>
                  <p className="overlay-text">This can take a few seconds.</p>
                </div>
              </div>
            )}
            {sent && (
              <div className="overlay">
                <div className="overlay-inner">
                  <Postmark className="sent-postmark" main="SENT" sub={sent.time} bottom={`${sent.main} ${sent.sub}`} />
                  <p className="overlay-title">Email sent</p>
                  <p className="overlay-text">To <strong>{form.to}</strong> from <strong>{form.fromEmail}</strong></p>
                  <button type="button" className="btn btn-secondary" onClick={() => setSent(null)}>Write another</button>
                </div>
              </div>
            )}

            {/* Envelope: who it's from, who it's to, what it's about */}
            <div className="envelope">
              <div className="env-row">
                <span className="env-label">From</span>
                <div className="env-fields env-two">
                  <LineInput label="Sender name" value={form.senderName} onChange={(v) => upd("senderName", v)} error={errors.senderName} />
                  <LineInput label="From email" inputMode="email" value={form.fromEmail} onChange={(v) => upd("fromEmail", v)} error={errors.fromEmail} />
                </div>
              </div>
              <p className="env-hint">Inboxes show the sender name. The address appears once the email is opened.</p>

              <div className="env-row">
                <label className="env-label" htmlFor={ids.to}>To</label>
                <div className="env-fields">
                  <LineInput id={ids.to} label="Recipients" placeholder="name@company.com" inputMode="email" value={form.to} onChange={(v) => upd("to", v)} error={errors.to} />
                  {(!ccOpen || !bccOpen) && (
                    <div className="env-toggles">
                      {!ccOpen && <button type="button" className="mini-btn" onClick={() => setShowCc(true)}>Cc</button>}
                      {!bccOpen && <button type="button" className="mini-btn" onClick={() => setShowBcc(true)}>Bcc</button>}
                    </div>
                  )}
                </div>
              </div>
              {ccOpen && (
                <div className="env-row">
                  <label className="env-label" htmlFor={ids.cc}>Cc</label>
                  <div className="env-fields"><LineInput id={ids.cc} label="Cc" placeholder="cc@company.com" value={form.cc} onChange={(v) => upd("cc", v)} /></div>
                </div>
              )}
              {bccOpen && (
                <div className="env-row">
                  <label className="env-label" htmlFor={ids.bcc}>Bcc</label>
                  <div className="env-fields"><LineInput id={ids.bcc} label="Bcc" placeholder="bcc@company.com" value={form.bcc} onChange={(v) => upd("bcc", v)} /></div>
                </div>
              )}
              <div className="env-row">
                <label className="env-label" htmlFor={ids.subject}>Subject</label>
                <div className="env-fields">
                  <LineInput id={ids.subject} label="Subject" className="subject" value={form.subject} onChange={(v) => upd("subject", v)} error={errors.subject} />
                </div>
              </div>
            </div>

            {/* Message */}
            <div className={`compose-section field ${errors.body ? "has-error" : ""}`}>
              <label className="field-label" htmlFor={ids.body}>Message</label>
              <textarea
                id={ids.body}
                className="input textarea"
                rows={10}
                value={form.body}
                onChange={(e) => upd("body", e.target.value)}
                aria-invalid={errors.body ? true : undefined}
                aria-describedby={`${ids.body}-hint`}
              />
              {errors.body && <p className="field-error">{errors.body}</p>}
              <p id={`${ids.body}-hint`} className="field-hint">
                Start a line with <code>1.</code> for a numbered step, or <code>•</code> / <code>-</code> for a bullet. <code>{"{{brand}}"}</code> becomes your sender name.
              </p>
            </div>

            {/* Details */}
            <div className="compose-section" role="group" aria-labelledby="details-title">
              <h3 id="details-title" className="section-legend">Details</h3>
              <div className="grid-2">
                <Field label="Recipient first name" value={form.firstName} onChange={(v) => upd("firstName", v)} />
                <div className="field">
                  <label className="field-label" htmlFor={ids.color}>Brand colour</label>
                  <div className="color-field">
                    <input id={ids.color} type="color" value={form.brandColor} onChange={(e) => upd("brandColor", e.target.value)} />
                    <input className="input mono" aria-label="Brand colour hex code" value={form.brandColor} onChange={(e) => upd("brandColor", e.target.value)} />
                  </div>
                </div>
                <Field label="Button label" value={form.cta} onChange={(v) => upd("cta", v)} />
                <Field label="Support contact" value={form.support} onChange={(v) => upd("support", v)} />
              </div>
            </div>

            {/* Delivery */}
            <div className="compose-section" role="group" aria-labelledby="delivery-title">
              <h3 id="delivery-title" className="section-legend">Delivery</h3>
              <div className="track-row">
                <span className="field-label track-label">Track</span>
                <label className="check"><input type="checkbox" defaultChecked /> {I.eye} Opens</label>
                <label className="check"><input type="checkbox" defaultChecked /> {I.click} Clicks</label>
              </div>
              <div className="field">
                <label className="field-label" htmlFor={ids.schedule}>Schedule for later</label>
                <div className="schedule-row">
                  <input id={ids.schedule} type="datetime-local" className="input" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />
                  {scheduleDate && <button type="button" className="btn btn-secondary" onClick={handleSchedule}>{I.clock} Schedule</button>}
                </div>
              </div>
              {drafts.length > 0 && (
                <p className="note">{I.folder} {drafts.length} draft{drafts.length > 1 ? "s" : ""} saved, the latest at {drafts[drafts.length - 1].savedAt}</p>
              )}
            </div>

            <div className="compose-actions">
              <button type="button" className="btn btn-secondary btn-lg" onClick={handleDraft}>{I.save} Save draft</button>
              <button type="button" className="btn btn-primary btn-lg" onClick={handleSend} disabled={sending}>
                {sending ? "Sending…" : "Send now"} {!sending && I.send}
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className={`pane preview-pane ${view === "preview" ? "is-active" : ""}`}>
          <div className="pane-head">
            <h2 className="section-title">Preview</h2>
            <div className="seg" role="group" aria-label="Preview size">
              <button type="button" aria-pressed={previewMode === "desktop"} onClick={() => setPreviewMode("desktop")}>{I.desktop} Desktop</button>
              <button type="button" aria-pressed={previewMode === "phone"} onClick={() => setPreviewMode("phone")}>{I.phone} Phone</button>
            </div>
          </div>
          <div className="preview-stage">
            <LivePreview form={form} previewMode={previewMode} />
          </div>
        </div>
      </div>

      <Toast toast={toast} />
    </>
  );
}
