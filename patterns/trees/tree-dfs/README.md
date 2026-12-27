# Tree DFS

<img src="diagram.svg" alt="Diagram: a binary search tree numbered in pre-order visit order, with its pre-order, in-order and post-order sequences" width="100%">

**Use it when** the answer for a node depends on the answers for its subtrees (depth, path sums, balance), or when a limit has to be passed down (checking a binary search tree).

**Cost:** O(n) time, O(height) stack space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`tree-dfs.js`](tree-dfs.js) and [`tree_dfs.py`](tree_dfs.py).

### JavaScript

```js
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
```

### Python

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(node):
    if node is None:
        return 0
    return 1 + max(max_depth(node.left), max_depth(node.right))


def preorder(node, out=None):
    out = [] if out is None else out
    if node is None:
        return out
    out.append(node.val)
    preorder(node.left, out)
    preorder(node.right, out)
    return out


tree = TreeNode(5,
                TreeNode(3, TreeNode(1), TreeNode(4)),
                TreeNode(8, None, TreeNode(9)))
print(max_depth(tree))  # 3
print(preorder(tree))  # [5, 3, 1, 4, 8, 9]
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Maximum Depth of Binary Tree](https://readmedaily.com/problems/maximum-depth-of-binary-tree/) | Easy |
| [Validate Binary Search Tree](https://readmedaily.com/problems/validate-binary-search-tree/) | Medium |
| [Binary Tree Maximum Path Sum](https://readmedaily.com/problems/binary-tree-maximum-path-sum/) | Hard |

## Learn more

📖 **[Tree DFS, explained in full](https://readmedaily.com/patterns/tree-dfs/)**: worked examples, common mistakes and every solution in both languages.

[← Trees](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
