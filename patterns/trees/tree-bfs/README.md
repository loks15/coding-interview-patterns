# Tree BFS

<img src="diagram.svg" alt="Diagram: a binary tree with each level shaded in its own colour and listed as level 0, level 1 and level 2" width="100%">

**Use it when** the question talks about levels: each level's values, averages or right-most node, zigzag order, or the nearest leaf.

**Cost:** O(n) time, O(width) queue space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`tree-bfs.js`](tree-bfs.js) and [`tree_bfs.py`](tree_bfs.py).

### JavaScript

```js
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
```

### Python

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def levels(root):
    result = []
    level = [root] if root else []
    while level:
        result.append([node.val for node in level])
        level = [child for node in level
                 for child in (node.left, node.right) if child]
    return result


root = TreeNode(1,
                TreeNode(2, TreeNode(4), TreeNode(5)),
                TreeNode(3, None, TreeNode(6)))
print(levels(root))  # [[1], [2, 3], [4, 5, 6]]
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Minimum Depth of Binary Tree](https://readmedaily.com/problems/minimum-depth-of-binary-tree/) | Easy |
| [Binary Tree Level Order Traversal](https://readmedaily.com/problems/binary-tree-level-order-traversal/) | Medium |
| [Serialize and Deserialize Binary Tree](https://readmedaily.com/problems/serialize-and-deserialize-binary-tree/) | Hard |

## Learn more

📖 **[Tree BFS, explained in full](https://readmedaily.com/patterns/tree-bfs/)**: worked examples, common mistakes and every solution in both languages.

[← Trees](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
