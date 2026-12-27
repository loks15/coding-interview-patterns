// Tree BFS: template. Run with `node tree-bfs.js`.
// Full explanation: https://readmedaily.com/patterns/tree-bfs/

function levels(root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    result.push(level.map((node) => node.val));
    level = level.flatMap((node) =>
      [node.left, node.right].filter(Boolean));
  }
  return result;
}
const root = {
  val: 1,
  left: { val: 2, left: { val: 4 }, right: { val: 5 } },
  right: { val: 3, right: { val: 6 } },
};
console.log(levels(root)); // [[1], [2, 3], [4, 5, 6]]
