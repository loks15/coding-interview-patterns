// Diagram for the binary search pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, card, cell, cx, indexes, pill, row, step, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 130;
  const nums = [1, 3, 5, 7, 9, 11, 13, 15];
  let b = row(x0, y0, nums, (i) => (i <= 3 ? { faded: true } : i === 5 ? { fill: C.greenFill, stroke: C.green } : {}));
  b += cell(x0 + 3 * step, y0, 7, { fill: C.amberFill, stroke: C.amber });
  b += indexes(x0, y0 + 70, nums.length);
  b += pill(cx(x0, 0), y0 + 104, "lo", C.blue);
  b += pill(cx(x0, 3), y0 + 104, "mid", C.amber);
  b += pill(cx(x0, 7), y0 + 104, "hi", C.blue);
  b += pill(cx(x0, 4), y0 - 22, "new lo", C.green);
  b += text(530, 140, "target = 11", { size: 17, weight: 700, mono: true });
  b += text(530, 170, "nums[mid] = 7 < 11", { size: 15, mono: true, color: C.muted });
  b += text(530, 196, "→ throw away the left half", { size: 15, color: C.muted });
  b += text(40, 288, "Each step halves what is left: 1,000,000 items need at most 20 comparisons.", { size: 15 });
  return card(W, 326, "Binary search", "Compare with the middle and discard the half that cannot hold the answer", b, "binary-search");
}
