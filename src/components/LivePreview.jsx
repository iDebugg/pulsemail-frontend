// Mirrors the email the server builds from the same fields. The email body keeps
// inline styles on purpose: it stands in for email HTML, not for the app's UI.

const EMAIL_FONT = "Helvetica, Arial, sans-serif";

export default function LivePreview({ form, previewMode }) {
  const brandColor = form.brandColor || "#008CFF";
  const brand = form.senderName || "Your Brand";
  const name = form.firstName || "there";
  const fill = (text) => text.replace(/\{\{brand\}\}/g, brand).replace(/\{\{month\}\}/g, "May");
  const subject = fill(form.subject || "Your subject line here");
  const bodyText = fill(form.body || "Start writing your email content...");
  const cta = form.cta || "Click Here →";
  const lines = bodyText.split("\n").filter(Boolean);
  const isPhone = previewMode === "phone";
  const pad = isPhone ? "18px 16px" : "28px 32px";

  return (
    <div className={`email-frame ${isPhone ? "is-phone" : ""}`}>
      <div className="inbox-head">
        <span className="inbox-avatar" style={{ background: brandColor }} aria-hidden="true">
          {brand.trim()[0]?.toUpperCase() || "?"}
        </span>
        <div className="inbox-meta">
          <div className="inbox-from"><strong>{brand}</strong> <span>&lt;{form.fromEmail || "sender@example.com"}&gt;</span></div>
          <div className="inbox-to">to {form.to || "recipient"}</div>
        </div>
      </div>

      <div style={{ background: brandColor, padding: isPhone ? "18px 16px" : "24px 28px" }}>
        <div style={{ fontSize: isPhone ? 18 : 22, fontWeight: 700, color: "#fff", fontFamily: EMAIL_FONT }}>{brand}</div>
      </div>

      <div style={{ padding: pad, color: "#1F2937", fontFamily: EMAIL_FONT, background: "#fff" }}>
        <div style={{ fontSize: isPhone ? 17 : 20, fontWeight: 700, lineHeight: 1.3, marginBottom: 16, color: "#111827" }}>{subject}</div>
        <div style={{ fontSize: 14, color: "#374151", marginBottom: 8 }}>Hi {name},</div>

        {lines.map((line, i) => {
          const trimmed = line.trim();
          const isStep = /^\d+[.)]/.test(trimmed);
          const isBullet = trimmed.startsWith("•") || trimmed.startsWith("-");
          if (isStep) {
            const num = trimmed.match(/^(\d+)/)[1];
            const rest = trimmed.replace(/^\d+[.)]\s*/, "");
            const prevIsStep = /^\d/.test(lines[i - 1]?.trim() || "");
            return (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 6, marginTop: i === 0 || prevIsStep ? 0 : 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: brandColor, color: "#fff", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>{num}</div>
                <span style={{ fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{rest}</span>
              </div>
            );
          }
          if (isBullet) {
            return (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 4, paddingLeft: 4 }}>
                <span style={{ color: brandColor, fontWeight: 700, fontSize: 16, lineHeight: 1.4 }}>•</span>
                <span style={{ fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{trimmed.replace(/^[•-]\s*/, "")}</span>
              </div>
            );
          }
          return <p key={i} style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, margin: "10px 0" }}>{trimmed}</p>;
        })}

        <div style={{ margin: "24px 0" }}>
          <div style={{ display: "inline-block", padding: "14px 32px", borderRadius: 8, background: brandColor, color: "#fff", fontSize: 14, fontWeight: 700, letterSpacing: "0.02em" }}>{cta}</div>
        </div>

        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: 16, fontSize: 12, color: "#9CA3AF", lineHeight: 1.6 }}>
          This email was sent by <strong style={{ color: "#6B7280" }}>{brand}</strong>.
        </div>

        {form.support?.trim() && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16, padding: "14px 16px", background: "#F4F5F8", borderRadius: 5 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#E9EBF0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="13" height="13" fill="none" stroke="#6B7280" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>Get in touch with {brand}. Available 24/7.</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: brandColor, marginTop: 2 }}>{form.support}</div>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 16, paddingTop: 12, fontSize: 11, color: "#A3A8B3" }}>
          © {new Date().getFullYear()} {brand} · <span style={{ textDecoration: "underline" }}>Unsubscribe</span> · <span style={{ textDecoration: "underline" }}>Privacy Policy</span>
        </div>
      </div>
    </div>
  );
}
