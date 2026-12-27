// Tree DFS: template. Run with `node tree-dfs.js`.
// Full explanation: https://readmedaily.com/patterns/tree-dfs/

function maxDepth(node) {
  if (!node) return 0;
  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));
}
function preorder(node, out = []) {
  if (!node) return out;
  out.push(node.val);
  preorder(node.left, out);
  preorder(node.right, out);
  return out;
}
const tree = {
  val: 5,
  left: { val: 3, left: { val: 1 }, right: { val: 4 } },
  right: { val: 8, right: { val: 9 } },
};
console.log(maxDepth(tree)); // 3
console.log(preorder(tree)); // [5, 3, 1, 4, 8, 9]
