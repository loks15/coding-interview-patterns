// Diagram for the binary search on the answer pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, card, cx, pill, row, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
  const x0 = 40, y0 = 140;
  const speeds = [1, 2, 3, 4, 5, 6, 7, 8];
  const ok = speeds.map((s) => [3, 6, 7, 11].reduce((t, p) => t + Math.ceil(p / s), 0) <= 8);
  let b = text(x0, y0 - 18, "speed", { size: 13, color: C.muted });
  b += row(x0, y0, speeds, (i) => (ok[i] ? { fill: C.greenFill, stroke: C.green } : { fill: C.redFill, stroke: C.red }));
  b += speeds.map((s, i) => text(cx(x0, i), y0 + 82, ok[i] ? "✓" : "✗", { size: 20, anchor: "middle", weight: 700, color: ok[i] ? C.green : C.red })).join("");
  const first = ok.indexOf(true);
  b += pill(cx(x0, first), y0 + 116, "answer", C.green);
  b += text(530, 130, "piles = [3, 6, 7, 11]", { size: 15, mono: true });
  b += text(530, 158, "Can I finish in 8 hours", { size: 15, color: C.muted });
  b += text(530, 180, "eating this many per hour?", { size: 15, color: C.muted });
  b += text(530, 214, "Once it works, every faster speed works", { size: 15, weight: 600 });
  b += text(40, 300, "When the yes/no check flips once, binary search finds the first ✓ without trying every value.", { size: 15 });
  return card(W, 338, "Binary search on the answer", "Guess a value, test it, and halve the range of guesses", b, "binary-search-on-answer");
}
