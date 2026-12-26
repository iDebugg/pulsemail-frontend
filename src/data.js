// Static content. Dashboard, Campaigns, Contacts and Analytics still read from here (no API yet).

export const EMAIL_TEMPLATES = [
  {
    id: "welcome",
    icon: "👋",
    name: "Welcome Email",
    category: "Onboarding",
    catColor: "#1E7F55",
    subject: "Welcome to PulseMail! 👋",
    body: "We're thrilled to have you on board!\n\nHere's how to get the most out of your first week:\n\n1. Set up your profile and preferences\n2. Explore your dashboard and key features\n3. Reach out anytime — our support team is here for you\n\nWe're glad you're here, and we can't wait to help you succeed. Just reply to this email if you ever have a question.",
    cta: "Get Started →",
    support: "+1 (800) 123-4567",
  },
  {
    id: "promo",
    icon: "🎁",
    name: "Promotional Offer",
    category: "Promotional",
    catColor: "#C99214",
    subject: "🎁 Exclusive 30% OFF — Limited Time!",
    body: "Good news — we've got something special for you.\n\nFor a limited time, take an exclusive discount on any of our premium plans:\n\n1. Click the button below to visit our store\n2. Add your favorite items to your cart\n3. Enter code SAVE30 at checkout\n\nThis offer runs through December 31, 2024, so don't wait too long!",
    cta: "Claim Your Discount →",
    support: "+1 (800) 000-1234",
  },
  {
    id: "newsletter",
    icon: "📰",
    name: "Monthly Newsletter",
    category: "Newsletter",
    catColor: "#2343D1",
    subject: "📰 Your May Update from PulseMail",
    body: "Here's what's new this month.\n\nWe've been hard at work — new features, growing momentum, and a few things we think you'll love:\n\n• New template builder is live\n• Open rates are up across the board\n• Fresh tips on writing subject lines that get opened\n\nThanks for being part of the journey. Hit reply anytime — we'd love to hear from you.",
    cta: "Read Full Update →",
    support: "+1 (800) 123-4567",
  },
  {
    id: "followup",
    icon: "🔄",
    name: "Follow-Up",
    category: "Re-engage",
    catColor: "#6B4FB8",
    subject: "Quick follow-up from PulseMail",
    body: "Just circling back on my last message — I know inboxes get busy, so wanted to make sure this didn't get buried.\n\nI'd love to show you how {{brand}} can streamline your workflow and save your team real time each week.\n\nGot 15 minutes this week for a quick call?",
    cta: "Book a Quick Call →",
    support: "+1 (800) 000-5678",
  },
  {
    id: "invoice",
    icon: "🧾",
    name: "Invoice / Receipt",
    category: "Transactional",
    catColor: "#BE3A2C",
    subject: "Your {{brand}} Invoice #MF-2024-0042",
    body: "Thanks for your payment — here are your invoice details:\n\nInvoice #MF-2024-0042\nDate: November 22, 2024\nPlan: Pro Monthly — $49.00\nStatus: Paid\n\nYour next billing date is December 22, 2024. You can update your billing details anytime in your account settings.",
    cta: "Download Invoice →",
    support: "billing@mailflow.io",
  },
];

export const CAMPAIGNS = [
  { id: 1, name: "Black Friday Mega Sale", type: "Promotional", status: "Live", sent: 12840, openRate: 42.5, clickRate: 8.0, date: "May 15, 2026" },
  { id: 2, name: "Weekly Product Digest", type: "Newsletter", status: "Live", sent: 8930, openRate: 33.0, clickRate: 7.0, date: "May 14, 2026" },
  { id: 3, name: "Year-End Review 2026", type: "Newsletter", status: "Scheduled", sent: 0, openRate: 0, clickRate: 0, date: "May 30, 2026" },
  { id: 4, name: "Customer Onboarding", type: "Transactional", status: "Live", sent: 3420, openRate: 80.0, clickRate: 26.0, date: "May 12, 2026" },
  { id: 5, name: "Re-engagement Series", type: "Re-engage", status: "Paused", sent: 4510, openRate: 20.0, clickRate: 4.0, date: "May 10, 2026" },
];

export const CONTACTS = [
  { id: 1, name: "Adebayo Johnson", email: "adebayo@company.ng", group: "VIP", active: "2h ago" },
  { id: 2, name: "Sarah Chen", email: "sarah.chen@startup.io", group: "Clients", active: "1d ago" },
  { id: 3, name: "Marcus Webb", email: "m.webb@agency.com", group: "Leads", active: "3h ago" },
  { id: 4, name: "Fatima Al-Rashid", email: "fatima@enterprise.co", group: "VIP", active: "5m ago" },
  { id: 5, name: "James Okonkwo", email: "james.o@tech.ng", group: "Newsletter", active: "1w ago" },
  { id: 6, name: "Elena Petrova", email: "elena.p@design.studio", group: "Clients", active: "2d ago" },
  { id: 7, name: "David Kim", email: "d.kim@venture.vc", group: "Leads", active: "4h ago" },
  { id: 8, name: "Amara Diallo", email: "amara@creative.sn", group: "VIP", active: "30m ago" },
];

export const CHART_DATA = [320, 480, 390, 620, 540, 710, 680];
export const CHART_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const STATUS_COLOR = { Live: "var(--ok)", Scheduled: "var(--warn)", Paused: "var(--err)", Draft: "var(--ink-3)" };
export const GROUP_COLOR = { VIP: "#C99214", Clients: "#2343D1", Leads: "#1E7F55", Newsletter: "#6B4FB8" };
