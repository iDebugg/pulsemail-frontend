import { useEffect, useRef, useState } from "react";
import { I } from "../icons.jsx";
import { initials } from "../format.js";

export default function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="user-menu" ref={ref}>
      <button
        type="button"
        className="avatar-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user.name || user.email}`}
        onClick={() => setOpen((o) => !o)}
      >
        {initials(user.name || user.email)}
      </button>
      {open && (
        <div className="menu" role="menu">
          <div className="menu-id">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <button type="button" role="menuitem" className="menu-item" onClick={onLogout}>
            {I.logout} Sign out
          </button>
        </div>
      )}
    </div>
  );
}
