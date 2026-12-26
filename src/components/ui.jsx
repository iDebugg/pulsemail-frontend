import { useId } from "react";
import { I } from "../icons.jsx";

/** Text input with a linked label and an error message announced to screen readers. */
export function Field({ label, value, onChange, placeholder, error, type = "text", className = "", hideLabel = false, ...rest }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={`field ${error ? "has-error" : ""} ${className}`}>
      {label && <label htmlFor={id} className={hideLabel ? "sr-only" : "field-label"}>{label}</label>}
      <input
        id={id}
        className="input"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        {...rest}
      />
      {error && <p id={errId} className="field-error">{error}</p>}
    </div>
  );
}

export function Badge({ label, color, dot = false }) {
  return (
    <span className="badge" style={{ "--c": color }}>
      {dot && <span className="badge-dot" aria-hidden="true" />}
      {label}
    </span>
  );
}

/** A postage stamp: perforated paper edge around a tinted face. */
export function Stamp({ color = "var(--cobalt)", as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag className={`stamp ${className}`} style={{ "--c": color }} {...rest}>
      <span className="stamp-face">{children}</span>
    </Tag>
  );
}

export function BrandMark({ size }) {
  return (
    <Stamp className={`brand-mark ${size === "lg" ? "brand-mark-lg" : ""}`} aria-hidden="true">
      {I.mail}
    </Stamp>
  );
}

/** Circular cancellation mark with text on the rings and wavy lines to the right. */
export function Postmark({ top = "PULSEMAIL · STUDIO", bottom, main, sub, waves = true, className = "" }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      className={`postmark ${className}`}
      viewBox={`0 0 ${waves ? 212 : 120} 120`}
      role="img"
      aria-label={[main, sub, bottom].filter(Boolean).join(" ")}
    >
      <defs>
        <path id={`${uid}-t`} d="M 17,60 a 43,43 0 1,1 86,0" />
        <path id={`${uid}-b`} d="M 11,60 a 49,49 0 0,0 98,0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="38" strokeWidth="1.4" />
      </g>
      <g fill="currentColor" className="pm-ring">
        <text><textPath href={`#${uid}-t`} startOffset="50%" textAnchor="middle">{top}</textPath></text>
        {bottom && <text><textPath href={`#${uid}-b`} startOffset="50%" textAnchor="middle">{bottom}</textPath></text>}
      </g>
      <text x="60" y="61" textAnchor="middle" fill="currentColor" className="pm-main">{main}</text>
      {sub && <text x="60" y="77" textAnchor="middle" fill="currentColor" className="pm-sub">{sub}</text>}
      {waves && (
        <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          {[36, 52, 68, 84].map((y) => (
            <path key={y} d={`M124 ${y} q 11 -7 22 0 t 22 0 t 22 0 t 22 0`} />
          ))}
        </g>
      )}
    </svg>
  );
}

export function Toast({ toast }) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.key} className={`toast toast-${toast.type}`}>
          {toast.type === "error" ? I.alert : I.check}
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
