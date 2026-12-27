// The "Which pattern should I use?" chart. One row per pattern, built from
// each pattern's `signal` in data/patterns.json.
import { C, W, arrow, box, card, text } from "../scripts/lib/svg.mjs";

export default function draw(data) {
  const rows = data.groups.flatMap((g) => g.patterns);
  const top = 104;
  const rh = 50;
  let b = text(28, top - 8, "If the problem says…", { size: 13, color: C.muted, weight: 600 });
  b += text(546, top - 8, "…reach for", { size: 13, color: C.muted, weight: 600 });
  rows.forEach((p, i) => {
    const y = top + i * rh;
    b += box(28, y, 460, 38, { fill: C.faint, stroke: C.border });
    b += text(44, y + 25, p.signal, { size: 15 });
    b += arrow(494, y + 19, 538, y + 19, "#94a3b8", { width: 2 });
    b += box(546, y, 246, 38, { fill: C.blueFill, stroke: C.blue, rx: 19 });
    b += text(669, y + 25, p.title, { size: 15, anchor: "middle", weight: 700, color: "#1e40af" });
  });
  const h = top + rows.length * rh + 40;
  b += text(W - 28, h - 20, "readmedaily.com/patterns/", { size: 13, anchor: "end", color: C.muted });
  return card(W, h, "Which pattern should I use?", "Match the wording of the problem to a pattern", b);
}
