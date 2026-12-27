// Diagram for the two pointers pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, card, cx, indexes, pill, row, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 120;
  const nums = [1, 2, 4, 6, 9, 11];
  let b = row(x0, y0, nums, (i) => (i === 0 ? { fill: C.faint, stroke: C.border, color: "#94a3b8" } : i === 1 ? { fill: C.blueFill, stroke: C.blue } : i === 5 ? { fill: C.amberFill, stroke: C.amber } : {}));
  b += indexes(x0, y0 + 70, nums.length);
  b += pill(cx(x0, 1), y0 + 102, "left", C.blue);
  b += pill(cx(x0, 5), y0 + 102, "right", C.amber);
  b += text(440, 130, "target = 13", { size: 17, weight: 700, mono: true });
  b += text(440, 162, "1 + 11 = 12  too small → left++", { size: 15, mono: true, color: C.muted });
  b += text(440, 190, "2 + 11 = 13  found  → [1, 5]", { size: 15, mono: true, color: C.green, weight: 600 });
  b += text(440, 228, "sum > target → right--", { size: 15, mono: true, color: C.muted });
  b += text(40, 278, "Sorted input means every move rules out a whole row of pairs: O(n) instead of O(n²).", { size: 15 });
  return card(W, 316, "Two pointers", "Two indexes walk towards each other through sorted data", b, "two-pointers");
}
