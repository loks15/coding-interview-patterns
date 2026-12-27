// Diagram for the monotonic stack pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, box, card, cx, indexes, pill, row, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 130;
  const t = [73, 74, 75, 71, 69, 72, 76];
  let b = text(x0, y0 - 16, "temperatures", { size: 13, color: C.muted });
  b += row(x0, y0, t, (i) => (i === 5 ? { fill: C.amberFill, stroke: C.amber } : i === 3 || i === 4 ? { fill: C.greenFill, stroke: C.green } : i === 2 ? { fill: C.blueFill, stroke: C.blue } : i === 6 ? { faded: true } : {}));
  b += indexes(x0, y0 + 70, t.length);
  b += pill(cx(x0, 5), y0 + 102, "today", C.amber);
  // The stack, drawn as a column
  const sx = 520, sb = 270;
  b += `<path d="M${sx},${sb - 170} L${sx},${sb} L${sx + 110},${sb} L${sx + 110},${sb - 170}" fill="none" stroke="#94a3b8" stroke-width="3"/>`;
  b += text(sx + 55, sb + 24, "stack", { size: 13, anchor: "middle", color: C.muted });
  const items = [[75, "keep", C.blue, C.blueFill], [71, "pop", C.green, C.greenFill], [69, "pop", C.green, C.greenFill]];
  items.forEach(([v, , stroke, fill], i) => {
    b += box(sx + 10, sb - 46 - i * 44, 90, 38, { fill, stroke, rx: 6 });
    b += text(sx + 55, sb - 20 - i * 44, v, { size: 18, anchor: "middle", weight: 600, mono: true });
  });
  b += text(sx + 124, sb - 104, "← popped: 72 is", { size: 14, color: C.green });
  b += text(sx + 124, sb - 84, "  their next warmer day", { size: 14, color: C.green });
  b += text(sx + 124, sb - 22, "← stays: 75 > 72", { size: 14, color: C.blue });
  b += text(40, 316, "Keep the stack in falling order; a bigger value settles every smaller one at once. O(n) overall.", { size: 15 });
  return card(W, 354, "Monotonic stack", "The most recent unsettled item is the first one you can settle", b, "stack");
}
