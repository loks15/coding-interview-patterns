// Diagram for the hashing pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, arrow, box, card, cell, cx, indexes, pill, row, step, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 130;
  const nums = [3, 8, 1, 8];
  let b = row(x0, y0, nums, (i) => (i === 3 ? { fill: C.amberFill, stroke: C.amber } : i < 3 ? { fill: C.blueFill, stroke: C.blue } : {}));
  b += indexes(x0, y0 + 74, nums.length);
  b += pill(cx(x0, 3), y0 - 18, "current", C.amber);
  b += arrow(x0 + 4 * step + 4, y0 + 26, 400, y0 + 26, C.text);
  b += text(338, y0 + 14, "has(8)?", { size: 14, anchor: "middle", color: C.muted, mono: true });
  b += box(410, 100, 210, 112, { fill: C.faint, stroke: "#94a3b8" });
  b += text(515, 128, "seen (a Set)", { size: 14, anchor: "middle", color: C.muted });
  b += [3, 8, 1].map((v, i) => cell(430 + i * 60, 142, v, { size: 50, fill: v === 8 ? C.greenFill : C.bg, stroke: v === 8 ? C.green : "#94a3b8" })).join("");
  b += text(650, 150, "8 is already there", { size: 16, weight: 600, color: C.green });
  b += text(650, 174, "→ duplicate found", { size: 16, color: C.green });
  b += text(40, 262, "Each lookup is O(1) on average, so one pass replaces a nested loop: O(n²) → O(n).", { size: 15 });
  return card(W, 300, "Hashing", "Remember what you have seen, then ask in O(1)", b, "hashing");
}
