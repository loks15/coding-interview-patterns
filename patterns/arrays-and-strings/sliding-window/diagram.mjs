// Diagram for the sliding window pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, arrow, box, card, cx, indexes, pill, row, step, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 130;
  const nums = [2, 1, 5, 1, 3, 2];
  let b = box(x0 + step - 6, y0 - 8, 3 * step + 6, 68, { fill: "none", stroke: C.blue, width: 3, rx: 10 });
  b += row(x0, y0, nums, (i) => (i === 1 ? { fill: C.redFill, stroke: C.red } : i === 2 || i === 3 ? { fill: C.blueFill, stroke: C.blue } : i === 4 ? { fill: C.greenFill, stroke: C.green } : {}));
  b += indexes(x0, y0 + 74, nums.length);
  b += pill(cx(x0, 1), y0 - 24, "drop", C.red);
  b += pill(cx(x0, 4), y0 - 24, "add", C.green);
  b += arrow(x0 + step - 6, y0 + 96, x0 + 2 * step - 6, y0 + 96, C.blue);
  b += arrow(x0 + 4 * step, y0 + 96, x0 + 5 * step, y0 + 96, C.blue);
  b += text(x0 + 3 * step - 3, y0 + 101, "window moves right", { size: 13, anchor: "middle", color: C.blue });
  b += text(450, 140, "k = 3", { size: 17, weight: 700, mono: true });
  b += text(450, 170, "sum(1, 5, 1)  = 7", { size: 15, mono: true, color: C.muted });
  b += text(450, 198, "7 − 1 + 3     = 9", { size: 15, mono: true, color: C.green, weight: 600 });
  b += text(40, 280, "Update the running total with one add and one drop instead of re-adding k numbers.", { size: 15 });
  return card(W, 318, "Sliding window", "A stretch of the array that grows on the right and shrinks on the left", b, "sliding-window");
}
