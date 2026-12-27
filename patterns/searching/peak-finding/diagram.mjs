// Diagram for the peak finding pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, box, card, pill, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 60, base = 250;
  const h = [1, 3, 6, 8, 7, 4, 2];
  let b = "";
  h.forEach((v, i) => {
    const bh = v * 17;
    const fill = i === 2 ? C.amberFill : i === 3 ? C.greenFill : i < 2 ? C.faint : C.blueFill;
    const stroke = i === 2 ? C.amber : i === 3 ? C.green : i < 2 ? C.border : C.blue;
    b += box(x0 + i * 58, base - bh, 46, bh, { fill, stroke, rx: 4 });
    b += text(x0 + i * 58 + 23, base - bh - 8, v, { size: 16, anchor: "middle", weight: 600, mono: true });
    b += text(x0 + i * 58 + 23, base + 20, i, { size: 12, anchor: "middle", color: C.muted, mono: true });
  });
  b += pill(x0 + 2 * 58 + 23, base + 50, "mid", C.amber);
  b += text(500, 140, "nums[mid] = 6 < nums[mid + 1] = 8", { size: 15, mono: true });
  b += text(500, 168, "→ still climbing", { size: 15, color: C.muted });
  b += text(500, 192, "→ a peak must be to the right", { size: 15, color: C.muted });
  b += text(500, 226, "peak at index 3", { size: 16, weight: 700, color: C.green });
  b += text(40, 342, "One neighbour comparison tells you which slope you are on, so you can still halve: O(log n).", { size: 15 });
  return card(W, 380, "Peak finding", "Binary search on data that rises and then falls", b, "peak-finding");
}
