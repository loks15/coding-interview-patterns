// Drawing helpers shared by every diagram. Each diagram is plain SVG with
// system fonts, so GitHub renders it with no external files.

export const C = {
  bg: "#ffffff",
  border: "#e2e8f0",
  text: "#0f172a",
  muted: "#64748b",
  faint: "#f1f5f9",
  blue: "#2563eb",
  blueFill: "#dbeafe",
  amber: "#d97706",
  amberFill: "#fef3c7",
  green: "#16a34a",
  greenFill: "#dcfce7",
  red: "#dc2626",
  redFill: "#fee2e2",
  wall: "#334155",
};
export const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
export const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function text(x, y, s, o = {}) {
  const {
    size = 16, color = C.text, anchor = "start", weight = 400, mono = false,
  } = o;
  return `<text x="${x}" y="${y}" font-family="${mono ? MONO : FONT}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;
}

export function box(x, y, w, h, o = {}) {
  const { fill = C.bg, stroke = C.border, rx = 8, width = 2, dash = "" } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
}

// One array cell with its value in the middle.
export function cell(x, y, value, o = {}) {
  const { size = 52, fill = C.bg, stroke = "#94a3b8", color = C.text, faded = false } = o;
  return box(x, y, size, size, { fill: faded ? C.faint : fill, stroke: faded ? C.border : stroke, rx: 6 })
    + text(x + size / 2, y + size / 2 + 7, value, { size: 20, anchor: "middle", weight: 600, color: faded ? "#cbd5e1" : color, mono: true });
}

export function row(x, y, values, style = () => ({}), size = 52, gap = 6) {
  return values.map((v, i) => cell(x + i * (size + gap), y, v, { size, ...style(i) })).join("");
}

export function indexes(x, y, n, size = 52, gap = 6) {
  return Array.from({ length: n }, (_, i) => text(x + i * (size + gap) + size / 2, y, i, { size: 12, anchor: "middle", color: C.muted, mono: true })).join("");
}

let markerCount = 0;
export function arrow(x1, y1, x2, y2, color = C.text, o = {}) {
  const { width = 2.5, dash = "", curve = 0 } = o;
  const id = `a${markerCount++}`;
  const marker = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker></defs>`;
  const d = curve
    ? `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + curve} ${x2},${y2}`
    : `M${x1},${y1} L${x2},${y2}`;
  return `${marker}<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""} marker-end="url(#${id})"/>`;
}

// A small rounded tag such as "L" or "mid".
export function pill(x, y, label, color, o = {}) {
  const { fill = color, textColor = "#ffffff", size = 13 } = o;
  const w = Math.max(30, label.length * (size * 0.62) + 16);
  return box(x - w / 2, y - size - 4, w, size + 12, { fill, stroke: fill, rx: (size + 12) / 2, width: 1 })
    + text(x, y + 2, label, { size, anchor: "middle", weight: 700, color: textColor });
}

// The white card every pattern diagram sits on, with the site address
// for the pattern in the corner when a slug is given.
export function card(w, h, title, subtitle, body, slug) {
  const footer = slug
    ? text(w - 28, h - 20, `readmedaily.com/patterns/${slug}/`, { size: 13, anchor: "end", color: C.muted })
    : "";
  markerCount = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}: ${esc(subtitle)}">
<title>${esc(title)}</title>
${box(1, 1, w - 2, h - 2, { rx: 16, stroke: C.border })}
${text(28, 44, title, { size: 24, weight: 700 })}
${text(28, 72, subtitle, { size: 15, color: C.muted })}
${body}
${footer}
</svg>
`;
}

export const W = 820; // width of every pattern diagram
export const step = 58; // array cell size plus gap
export const cx = (x0, i) => x0 + i * step + 26; // centre of cell i

// Binary tree drawing shared by the two tree diagrams.
export function tree(nodes, edges, o = {}) {
  const { badge = {}, style = () => ({}) } = o;
  let b = "";
  for (const [a, c] of edges) {
    const [ax, ay] = nodes[a], [bx, by] = nodes[c];
    b += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#94a3b8" stroke-width="2"/>`;
  }
  for (const [label, [x, y]] of Object.entries(nodes)) {
    const { fill = C.bg, stroke = "#94a3b8" } = style(label);
    b += `<circle cx="${x}" cy="${y}" r="24" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    b += text(x, y + 7, label, { size: 18, anchor: "middle", weight: 600, mono: true });
    if (badge[label]) {
      b += `<circle cx="${x + 22}" cy="${y - 20}" r="11" fill="${C.amber}"/>`;
      b += text(x + 22, y - 15, badge[label], { size: 12, anchor: "middle", weight: 700, color: "#ffffff" });
    }
  }
  return b;
}
