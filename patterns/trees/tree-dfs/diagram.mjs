// Diagram for the tree dfs pattern. Run `npm run build` to redraw diagram.svg.
import { C, W, card, text, tree } from "../../../scripts/lib/svg.mjs";

export default function draw(data) {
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
  return card(W, 378, "Tree DFS", "Go as deep as possible down one branch before trying the next", b, "tree-dfs");
}
