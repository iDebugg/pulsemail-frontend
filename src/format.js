/** Date parts shown on postmarks: "26 DEC", "2026", "SATURDAY", "14:32". */
export function postmarkDate(d = new Date()) {
  return {
    main: `${d.getDate()} ${d.toLocaleString("en-GB", { month: "short" }).toUpperCase()}`,
    sub: String(d.getFullYear()),
    weekday: d.toLocaleString("en-GB", { weekday: "long" }).toUpperCase(),
    time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

export function initials(text = "") {
  return text.trim().split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "U";
}
