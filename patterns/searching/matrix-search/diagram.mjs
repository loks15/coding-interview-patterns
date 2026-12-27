// Diagram for the matrix search pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, arrow, card, cell, pill, row, step, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const g = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]];
  const path = [[0, 3], [0, 2], [0, 1], [1, 1]];
  const x0 = 60, y0 = 122, s = 52, gap = 6;
  const on = (r, c) => path.findIndex(([pr, pc]) => pr === r && pc === c);
  let b = "";
  g.forEach((r, ri) => r.forEach((v, ci) => {
    const k = on(ri, ci);
    const style = k === path.length - 1 ? { fill: C.greenFill, stroke: C.green } : k >= 0 ? { fill: C.amberFill, stroke: C.amber } : {};
    b += cell(x0 + ci * (s + gap), y0 + ri * (s + gap), v, { size: s, ...style });
  }));
  const ctr = ([r, c]) => [x0 + c * (s + gap) + s / 2, y0 + r * (s + gap) + s / 2];
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, ay] = ctr(path[i]);
    const [bx, by] = ctr(path[i + 1]);
    const dx = Math.sign(bx - ax) * 18, dy = Math.sign(by - ay) * 18;
    b += arrow(ax + dx, ay + dy, bx - dx, by - dy, C.text, { width: 2 });
  }
  b += pill(x0 + 3 * (s + gap) + s / 2, y0 - 10, "start", C.amber);
  b += text(390, 130, "target = 5", { size: 17, weight: 700, mono: true });
  b += text(390, 162, "11 > 5 → go left", { size: 15, mono: true, color: C.muted });
  b += text(390, 188, " 7 > 5 → go left", { size: 15, mono: true, color: C.muted });
  b += text(390, 214, " 4 < 5 → go down", { size: 15, mono: true, color: C.muted });
  b += text(390, 240, " 5 = 5 → found", { size: 15, mono: true, color: C.green, weight: 600 });
  b += text(390, 282, "Rows and columns are both sorted.", { size: 15 });
  b += text(390, 306, "Each step removes a row or a column:", { size: 15 });
  b += text(390, 330, "O(rows + columns).", { size: 15 });
  return card(W, 400, "Matrix search", "Walk a staircase from the top-right corner", b, "matrix-search");
}
