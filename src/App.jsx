import { useEffect, useState } from "react";
import { api, clearToken, getToken } from "./api.js";
import { I } from "./icons.jsx";
import { postmarkDate } from "./format.js";
import { BrandMark, Postmark } from "./components/ui.jsx";
import UserMenu from "./components/UserMenu.jsx";
import AddContactModal from "./components/AddContactModal.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SendMailPage from "./pages/SendMailPage.jsx";
import CampaignsPage from "./pages/CampaignsPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: I.grid, sub: "How your sends performed over the last seven days." },
  { id: "sendmail", label: "Send mail", icon: I.send, sub: "Pick a template, write your message and check the preview before it goes out." },
  { id: "campaigns", label: "Campaigns", icon: I.mail, sub: "Everything you've sent, scheduled or paused." },
  { id: "contacts", label: "Contacts", icon: I.users, sub: "The people you send to, sorted into groups." },
  { id: "analytics", label: "Analytics", icon: I.bar, sub: "Deliverability health and the campaigns that landed best." },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [showAdd, setShowAdd] = useState(false);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getToken()));

  // Auto-login if a token is stored
  useEffect(() => {
    if (!getToken()) return;
    api("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => clearToken())
      .finally(() => setAuthLoading(false));
  }, []);

  if (authLoading) {
    return (
      <div className="boot">
        <BrandMark size="lg" />
        <p>Loading PulseMail…</p>
      </div>
    );
  }

  if (!user) return <AuthPage onLogin={setUser} />;

  const current = NAV.find((n) => n.id === page);
  const pm = postmarkDate();
  const go = (id) => { setPage(id); window.scrollTo({ top: 0 }); };
  const handleLogout = () => { clearToken(); setUser(null); setPage("dashboard"); };

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="topbar">
        <div className="topbar-inner">
          <button type="button" className="brand" onClick={() => go("dashboard")}>
            <BrandMark />
            <span className="brand-word">PulseMail</span>
          </button>

          <nav className="tabs" aria-label="Main">
            {NAV.map((n) => (
              <button key={n.id} type="button" className="tab" aria-current={page === n.id ? "page" : undefined} onClick={() => go(n.id)}>
                <span>{n.label}</span>
              </button>
            ))}
          </nav>

          <div className="topbar-actions">
            {page !== "sendmail" && (
              <button type="button" className="btn btn-stamp compose-btn" onClick={() => go("sendmail")}>{I.plus} Compose</button>
            )}
            <UserMenu user={user} onLogout={handleLogout} />
          </div>
        </div>
      </header>

      <main id="main" className="main">
        <div className="page" key={page}>
          <header className="page-head">
            <div>
              <h1 className="page-title">{current.label}</h1>
              <p className="page-sub">{current.sub}</p>
            </div>
            <Postmark className="page-postmark" main={pm.main} sub={pm.sub} bottom={pm.weekday} />
          </header>

          {page === "dashboard" && <DashboardPage />}
          {page === "sendmail" && <SendMailPage user={user} />}
          {page === "campaigns" && <CampaignsPage />}
          {page === "contacts" && <ContactsPage onAdd={() => setShowAdd(true)} />}
          {page === "analytics" && <AnalyticsPage />}
        </div>
      </main>

      <nav className="bottom-tabs" aria-label="Main">
        {NAV.map((n) => (
          <button key={n.id} type="button" className="btab" aria-current={page === n.id ? "page" : undefined} onClick={() => go(n.id)}>
            {n.icon}
            <span>{n.label}</span>
          </button>
        ))}
      </nav>

      {showAdd && <AddContactModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}
