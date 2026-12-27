// Draws every diagram in images/ as SVG. Run: node scripts/draw.mjs
// The drawings are plain SVG with system fonts, so GitHub renders them
// without any external files.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "images");
mkdirSync(OUT, { recursive: true });

const C = {
  bg: "#ffffff",
  border: "#e2e8f0",
  text: "#0f172a",
  muted: "#64748b",
  faint: "#f1f5f9",
  blue: "#2563eb",
  blueFill: "#dbeafe",
  amber: "#d97706",
  amberFill: "#fef3c7",
  green: "#16a34a",
  greenFill: "#dcfce7",
  red: "#dc2626",
  redFill: "#fee2e2",
  wall: "#334155",
};
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function text(x, y, s, o = {}) {
  const {
    size = 16, color = C.text, anchor = "start", weight = 400, mono = false,
  } = o;
  return `<text x="${x}" y="${y}" font-family="${mono ? MONO : FONT}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;
}

function box(x, y, w, h, o = {}) {
  const { fill = C.bg, stroke = C.border, rx = 8, width = 2, dash = "" } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
}

// One array cell with its value in the middle.
function cell(x, y, value, o = {}) {
  const { size = 52, fill = C.bg, stroke = "#94a3b8", color = C.text, faded = false } = o;
  return box(x, y, size, size, { fill: faded ? C.faint : fill, stroke: faded ? C.border : stroke, rx: 6 })
    + text(x + size / 2, y + size / 2 + 7, value, { size: 20, anchor: "middle", weight: 600, color: faded ? "#cbd5e1" : color, mono: true });
}

function row(x, y, values, style = () => ({}), size = 52, gap = 6) {
  return values.map((v, i) => cell(x + i * (size + gap), y, v, { size, ...style(i) })).join("");
}

function indexes(x, y, n, size = 52, gap = 6) {
  return Array.from({ length: n }, (_, i) => text(x + i * (size + gap) + size / 2, y, i, { size: 12, anchor: "middle", color: C.muted, mono: true })).join("");
}

let markerCount = 0;
function arrow(x1, y1, x2, y2, color = C.text, o = {}) {
  const { width = 2.5, dash = "", curve = 0 } = o;
  const id = `a${markerCount++}`;
  const marker = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker></defs>`;
  const d = curve
    ? `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + curve} ${x2},${y2}`
    : `M${x1},${y1} L${x2},${y2}`;
  return `${marker}<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""} marker-end="url(#${id})"/>`;
}

// A small rounded tag such as "L" or "mid".
function pill(x, y, label, color, o = {}) {
  const { fill = color, textColor = "#ffffff", size = 13 } = o;
  const w = Math.max(30, label.length * (size * 0.62) + 16);
  return box(x - w / 2, y - size - 4, w, size + 12, { fill, stroke: fill, rx: (size + 12) / 2, width: 1 })
    + text(x, y + 2, label, { size, anchor: "middle", weight: 700, color: textColor });
}

function card(name, w, h, title, subtitle, body, slug) {
  const footer = slug
    ? text(w - 28, h - 20, `readmedaily.com/patterns/${slug}/`, { size: 13, anchor: "end", color: C.muted })
    : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}: ${esc(subtitle)}">
<title>${esc(title)}</title>
${box(1, 1, w - 2, h - 2, { rx: 16, stroke: C.border })}
${text(28, 44, title, { size: 24, weight: 700 })}
${text(28, 72, subtitle, { size: 15, color: C.muted })}
${body}
${footer}
</svg>
`;
  writeFileSync(join(OUT, `${name}.svg`), svg);
  markerCount = 0;
}

const W = 820;
const step = 58; // cell size plus gap
const cx = (x0, i) => x0 + i * step + 26; // centre of cell i

// 1. Hashing
{
  const x0 = 40, y0 = 130;
  const nums = [3, 8, 1, 8];
  let b = row(x0, y0, nums, (i) => (i === 3 ? { fill: C.amberFill, stroke: C.amber } : i < 3 ? { fill: C.blueFill, stroke: C.blue } : {}));
  b += indexes(x0, y0 + 74, nums.length);
  b += pill(cx(x0, 3), y0 - 18, "current", C.amber);
  b += arrow(x0 + 4 * step + 4, y0 + 26, 400, y0 + 26, C.text);
  b += text(338, y0 + 14, "has(8)?", { size: 14, anchor: "middle", color: C.muted, mono: true });
  b += box(410, 100, 210, 112, { fill: C.faint, stroke: "#94a3b8" });
  b += text(515, 128, "seen (a Set)", { size: 14, anchor: "middle", color: C.muted });
  b += [3, 8, 1].map((v, i) => cell(430 + i * 60, 142, v, { size: 50, fill: v === 8 ? C.greenFill : C.bg, stroke: v === 8 ? C.green : "#94a3b8" })).join("");
  b += text(650, 150, "8 is already there", { size: 16, weight: 600, color: C.green });
  b += text(650, 174, "→ duplicate found", { size: 16, color: C.green });
  b += text(40, 262, "Each lookup is O(1) on average, so one pass replaces a nested loop: O(n²) → O(n).", { size: 15 });
  card("hashing", W, 300, "Hashing", "Remember what you have seen, then ask in O(1)", b, "hashing");
}

// 2. Two pointers
{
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
  card("two-pointers", W, 316, "Two pointers", "Two indexes walk towards each other through sorted data", b, "two-pointers");
}

// 3. Sliding window
{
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
  card("sliding-window", W, 318, "Sliding window", "A stretch of the array that grows on the right and shrinks on the left", b, "sliding-window");
}

// 4. Prefix sums
{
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
  card("prefix-sums", W, 338, "Prefix sums", "prefix[i] holds the total of everything before index i", b, "prefix-sums");
}

// 5. Binary search
{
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
  card("binary-search", W, 326, "Binary search", "Compare with the middle and discard the half that cannot hold the answer", b, "binary-search");
}

// 6. Binary search on the answer
{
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
  card("binary-search-on-answer", W, 338, "Binary search on the answer", "Guess a value, test it, and halve the range of guesses", b, "binary-search-on-answer");
}

// 7. Peak finding
{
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
  card("peak-finding", W, 380, "Peak finding", "Binary search on data that rises and then falls", b, "peak-finding");
}

// 8. Matrix search
{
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
  card("matrix-search", W, 400, "Matrix search", "Walk a staircase from the top-right corner", b, "matrix-search");
}

// 9. Rotated sorted array
{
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
  card("rotated-array-search", W, 342, "Rotated sorted arrays", "A sorted array cut once and swapped round", b, "rotated-array-search");
}

// 10. Monotonic stack
{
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
  card("stack", W, 354, "Monotonic stack", "The most recent unsettled item is the first one you can settle", b, "stack");
}

// 11. Linked list: fast and slow pointers
{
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
  card("linked-list-pointers", W, 356, "Fast and slow pointers", "Two runners on one list: the faster one laps the slower one in a loop", b, "linked-list-pointers");
}

// Binary tree drawing shared by the two tree diagrams.
function tree(nodes, edges, o = {}) {
  const { badge = {}, style = () => ({}) } = o;
  let b = "";
  for (const [a, c] of edges) {
    const [ax, ay] = nodes[a], [bx, by] = nodes[c];
    b += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#94a3b8" stroke-width="2"/>`;
  }
  for (const [label, [x, y]] of Object.entries(nodes)) {
    const { fill = C.bg, stroke = "#94a3b8" } = style(label);
    b += `<circle cx="${x}" cy="${y}" r="24" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    b += text(x, y + 7, label, { size: 18, anchor: "middle", weight: 600, mono: true });
    if (badge[label]) {
      b += `<circle cx="${x + 22}" cy="${y - 20}" r="11" fill="${C.amber}"/>`;
      b += text(x + 22, y - 15, badge[label], { size: 12, anchor: "middle", weight: 700, color: "#ffffff" });
    }
  }
  return b;
}

// 12. Tree DFS
{
  const nodes = { 5: [220, 120], 3: [130, 200], 8: [310, 200], 1: [80, 280], 4: [180, 280], 9: [360, 280] };
  const edges = [[5, 3], [5, 8], [3, 1], [3, 4], [8, 9]];
  let b = tree(nodes, edges, { badge: { 5: 1, 3: 2, 1: 3, 4: 4, 8: 5, 9: 6 }, style: () => ({ fill: C.blueFill, stroke: C.blue }) });
  b += text(450, 130, "Orange numbers: pre-order visit order", { size: 14, color: C.amber, weight: 600 });
  b += text(450, 166, "pre-order   5 3 1 4 8 9", { size: 15, mono: true });
  b += text(450, 192, "in-order    1 3 4 5 8 9", { size: 15, mono: true, color: C.green, weight: 600 });
  b += text(450, 218, "post-order  1 4 3 9 8 5", { size: 15, mono: true });
  b += text(450, 252, "In-order on a search tree", { size: 14, color: C.muted });
  b += text(450, 272, "gives the values sorted.", { size: 14, color: C.muted });
  b += text(40, 340, "Solve each subtree with the same function, then combine: answers flow up, limits flow down.", { size: 15 });
  card("tree-dfs", W, 378, "Tree DFS", "Go as deep as possible down one branch before trying the next", b, "tree-dfs");
}

// 13. Tree BFS
{
  const nodes = { 1: [230, 128], 2: [140, 206], 3: [320, 206], 4: [90, 284], 5: [190, 284], 6: [370, 284] };
  const edges = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]];
  const level = { 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2 };
  const fills = [[C.blueFill, C.blue], [C.amberFill, C.amber], [C.greenFill, C.green]];
  let b = [0, 1, 2].map((l) => box(40, 100 + l * 78, 380, 56, { fill: C.faint, stroke: "none", rx: 10, width: 0 })).join("");
  b += tree(nodes, edges, { style: (k) => ({ fill: fills[level[k]][0], stroke: fills[level[k]][1] }) });
  b += text(470, 134, "level 0   [1]", { size: 15, mono: true, color: C.blue, weight: 600 });
  b += text(470, 212, "level 1   [2, 3]", { size: 15, mono: true, color: C.amber, weight: 600 });
  b += text(470, 290, "level 2   [4, 5, 6]", { size: 15, mono: true, color: C.green, weight: 600 });
  b += text(40, 340, "A queue holds one level at a time. The first leaf you meet is the nearest one.", { size: 15 });
  card("tree-bfs", W, 378, "Tree BFS", "Visit the tree level by level, nearest nodes first", b, "tree-bfs");
}

// 14. Grid BFS
{
  const grid = ["S.#....", "..#.##.", "....#..", "##.#..G", "......."];
  const rows = grid.length, cols = grid[0].length;
  const dist = grid.map((r) => Array.from(r, () => -1));
  const q = [[0, 0]];
  dist[0][0] = 0;
  for (let h = 0; h < q.length; h++) {
    const [r, c] = q[h];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] === "#" || dist[nr][nc] !== -1) continue;
      dist[nr][nc] = dist[r][c] + 1;
      q.push([nr, nc]);
    }
  }
  const shades = ["#eff6ff", "#dbeafe", "#bfdbfe", "#93c5fd", "#60a5fa"];
  const x0 = 40, y0 = 100, s = 44, gap = 4;
  let b = "";
  grid.forEach((r, ri) => [...r].forEach((ch, ci) => {
    const x = x0 + ci * (s + gap), y = y0 + ri * (s + gap);
    if (ch === "#") {
      b += box(x, y, s, s, { fill: C.wall, stroke: C.wall, rx: 5 });
      return;
    }
    const d = dist[ri][ci];
    const fill = ch === "G" ? C.greenFill : ch === "S" ? C.amberFill : shades[Math.min(4, Math.floor(d / 2))];
    const stroke = ch === "G" ? C.green : ch === "S" ? C.amber : "#93c5fd";
    b += box(x, y, s, s, { fill, stroke, rx: 5 });
    b += text(x + s / 2, y + s / 2 + 6, ch === "S" ? "S" : d, { size: 16, anchor: "middle", weight: 600, mono: true, color: ch === "G" ? C.green : C.text });
  }));
  const [gr, gc] = [3, 6];
  b += text(420, 130, "Numbers: steps from S", { size: 15, weight: 600 });
  b += text(420, 160, "BFS fills the grid in rings,", { size: 15, color: C.muted });
  b += text(420, 182, "so the first time it reaches a cell", { size: 15, color: C.muted });
  b += text(420, 204, "is by a shortest route.", { size: 15, color: C.muted });
  b += text(420, 240, `Goal reached in ${dist[gr][gc]} steps`, { size: 16, weight: 700, color: C.green });
  b += text(420, 274, "DFS explores the same cells but in", { size: 15, color: C.muted });
  b += text(420, 296, "no particular order: good for counting", { size: 15, color: C.muted });
  b += text(420, 318, "regions, not for shortest paths.", { size: 15, color: C.muted });
  b += text(40, 372, "Dark cells are walls. Every open cell is visited once: O(rows × columns).", { size: 15 });
  card("bfs-and-dfs", W, 410, "BFS and DFS on a grid", "Spread out from the start one step at a time", b, "bfs-and-dfs");
}

// Pattern picker
{
  const rowsData = [
    ["The input is sorted and you need one value", "Binary search", "binary-search"],
    ["The input is sorted and you need a pair or a triple", "Two pointers", "two-pointers"],
    ["Longest or shortest stretch, substring or subarray", "Sliding window", "sliding-window"],
    ["Many range sums, or subarrays that add up to k", "Prefix sums", "prefix-sums"],
    ["Seen it before? Counts, pairs, duplicates, groups", "Hashing", "hashing"],
    ["Smallest speed, size or capacity that still works", "Binary search on the answer", "binary-search-on-answer"],
    ["Next greater item, matching brackets, undo", "Monotonic stack", "stack"],
    ["Linked list: cycles, middle, reversing in place", "Fast and slow pointers", "linked-list-pointers"],
    ["Binary tree: depths, paths, checking every subtree", "Tree DFS", "tree-dfs"],
    ["Binary tree: level by level, nearest leaf", "Tree BFS", "tree-bfs"],
    ["Grid or graph: shortest route, regions, spreading", "BFS and DFS", "bfs-and-dfs"],
  ];
  const top = 104, rh = 50;
  let b = text(28, top - 8, "If the problem says…", { size: 13, color: C.muted, weight: 600 });
  b += text(546, top - 8, "…reach for", { size: 13, color: C.muted, weight: 600 });
  rowsData.forEach(([q, p], i) => {
    const y = top + i * rh;
    b += box(28, y, 460, 38, { fill: C.faint, stroke: C.border });
    b += text(44, y + 25, q, { size: 15 });
    b += arrow(494, y + 19, 538, y + 19, "#94a3b8", { width: 2 });
    b += box(546, y, 246, 38, { fill: C.blueFill, stroke: C.blue, rx: 19 });
    b += text(669, y + 25, p, { size: 15, anchor: "middle", weight: 700, color: "#1e40af" });
  });
  const h = top + rowsData.length * rh + 40;
  b += text(W - 28, h - 20, "readmedaily.com/patterns/", { size: 13, anchor: "end", color: C.muted });
  card("pattern-picker", W, h, "Which pattern should I use?", "Match the wording of the problem to a pattern", b);
}

// Banner
{
  const w = 1280, h = 640;
  let b = "";
  const vals = [1, 3, 5, 7, 9, 11, 13];
  vals.forEach((v, i) => {
    const hi = i === 3;
    b += box(150 + i * 140, 400, 120, 120, { fill: hi ? C.amberFill : C.blueFill, stroke: hi ? C.amber : C.blue, rx: 14, width: 3 });
    b += text(210 + i * 140, 478, v, { size: 48, anchor: "middle", weight: 700, mono: true, color: hi ? "#92400e" : "#1e40af" });
  });
  b += pill(210, 570, "lo", C.blue, { size: 22 });
  b += pill(630, 570, "mid", C.amber, { size: 22 });
  b += pill(1050, 570, "hi", C.blue, { size: 22 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Coding interview patterns, with diagrams and solved problems">
<title>Coding interview patterns</title>
<rect width="${w}" height="${h}" fill="${C.bg}"/>
<rect x="0" y="0" width="${w}" height="12" fill="${C.blue}"/>
${text(640, 170, "Coding Interview Patterns", { size: 76, anchor: "middle", weight: 800 })}
${text(640, 240, "14 patterns · 49 solved problems · JavaScript and Python", { size: 32, anchor: "middle", color: C.muted })}
${text(640, 300, "readmedaily.com/patterns", { size: 30, anchor: "middle", weight: 600, color: C.blue })}
${b}
</svg>
`;
  writeFileSync(join(OUT, "banner.svg"), svg);
}

console.log(`Wrote diagrams to ${OUT}`);
