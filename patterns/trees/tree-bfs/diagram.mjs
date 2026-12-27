// Diagram for the tree bfs pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, box, card, text, tree } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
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
  return card(W, 378, "Tree BFS", "Visit the tree level by level, nearest nodes first", b, "tree-bfs");
}
