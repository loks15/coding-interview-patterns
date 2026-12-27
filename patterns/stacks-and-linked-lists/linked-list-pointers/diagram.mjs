// Diagram for the linked list: fast and slow pointers pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, arrow, card, cx, pill, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 50, y0 = 140, gapN = 118;
  let b = "";
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * gapN;
    const fill = i === 1 ? C.blueFill : i === 3 ? C.amberFill : C.bg;
    const stroke = i === 1 ? C.blue : i === 3 ? C.amber : "#94a3b8";
    b += `<circle cx="${x + 28}" cy="${y0 + 28}" r="28" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    b += text(x + 28, y0 + 35, i + 1, { size: 20, anchor: "middle", weight: 600, mono: true });
    if (i < 5) b += arrow(x + 60, y0 + 28, x + gapN - 6, y0 + 28, C.text, { width: 2 });
  }
  b += arrow(x0 + 5 * gapN + 28, y0 + 60, x0 + 2 * gapN + 34, y0 + 60, C.red, { curve: 70, width: 2 });
  b += text(x0 + 3.5 * gapN + 28, y0 + 124, "cycle: 6 points back to 3", { size: 14, anchor: "middle", color: C.red });
  b += pill(x0 + gapN + 28, y0 - 18, "slow +1", C.blue);
  b += pill(x0 + 3 * gapN + 28, y0 - 18, "fast +2", C.amber);
  b += text(40, 318, "If fast ever lands on slow, the list loops. If fast reaches the end, it does not. O(1) extra space.", { size: 15 });
  return card(W, 356, "Fast and slow pointers", "Two runners on one list: the faster one laps the slower one in a loop", b, "linked-list-pointers");
}
