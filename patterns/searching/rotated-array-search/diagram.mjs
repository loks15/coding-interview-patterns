// Diagram for the rotated sorted array pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, box, card, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 60, base = 250;
  const h = [4, 5, 6, 7, 0, 1, 2];
  let b = "";
  h.forEach((v, i) => {
    const bh = 14 + v * 22;
    const fill = i === 3 ? C.amberFill : i === 4 ? C.greenFill : i < 4 ? C.blueFill : C.faint;
    const stroke = i === 3 ? C.amber : i === 4 ? C.green : i < 4 ? C.blue : "#94a3b8";
    b += box(x0 + i * 58, base - bh, 46, bh, { fill, stroke, rx: 4 });
    b += text(x0 + i * 58 + 23, base - bh - 8, v, { size: 16, anchor: "middle", weight: 600, mono: true });
    b += text(x0 + i * 58 + 23, base + 20, i, { size: 12, anchor: "middle", color: C.muted, mono: true });
  });
  b += `<line x1="${x0 + 3 * 58 + 52}" y1="96" x2="${x0 + 3 * 58 + 52}" y2="${base}" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5"/>`;
  b += text(x0 + 3 * 58 + 58, 110, "the drop", { size: 14, color: C.red, weight: 600 });
  b += text(500, 140, "nums[mid] = 7 > nums[hi] = 2", { size: 15, mono: true });
  b += text(500, 168, "→ the drop is right of mid", { size: 15, color: C.muted });
  b += text(500, 192, "→ lo = mid + 1", { size: 15, color: C.muted, mono: true });
  b += text(500, 226, "minimum = 0 at index 4", { size: 16, weight: 700, color: C.green });
  b += text(40, 304, "One half is always properly sorted. Compare with the end to see which half holds the drop.", { size: 15 });
  return card(W, 342, "Rotated sorted arrays", "A sorted array cut once and swapped round", b, "rotated-array-search");
}
