// Diagram for the prefix sums pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, card, indexes, row, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 100, y0 = 112;
  const nums = [3, 1, 4, 1, 5];
  const prefix = [0, 3, 4, 8, 9, 14];
  let b = text(28, y0 + 33, "nums", { size: 14, color: C.muted, mono: true });
  b += row(x0 + 29, y0, nums, (i) => (i >= 1 && i <= 3 ? { fill: C.blueFill, stroke: C.blue } : {}));
  b += text(28, y0 + 113, "prefix", { size: 14, color: C.muted, mono: true });
  b += row(x0, y0 + 80, prefix, (i) => (i === 1 ? { fill: C.amberFill, stroke: C.amber } : i === 4 ? { fill: C.greenFill, stroke: C.green } : {}));
  b += indexes(x0, y0 + 152, prefix.length);
  b += text(490, 140, "sum of nums[1..3]", { size: 15, color: C.muted });
  b += text(490, 170, "= 1 + 4 + 1 = 6", { size: 16, mono: true });
  b += text(490, 204, "= prefix[4] − prefix[1]", { size: 16, mono: true });
  b += text(490, 232, "= 9 − 3 = 6", { size: 16, mono: true, color: C.green, weight: 600 });
  b += text(40, 300, "Build the running totals once in O(n); after that every range sum is one subtraction.", { size: 15 });
  return card(W, 338, "Prefix sums", "prefix[i] holds the total of everything before index i", b, "prefix-sums");
}
