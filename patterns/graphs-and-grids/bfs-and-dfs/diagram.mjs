// Diagram for the grid bfs pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, box, card, cell, step, text } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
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
  return card(W, 410, "BFS and DFS on a grid", "Spread out from the start one step at a time", b, "bfs-and-dfs");
}
