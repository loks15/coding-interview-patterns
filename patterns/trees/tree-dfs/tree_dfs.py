# Tree DFS: template. Run with `python3 tree_dfs.py`.
# Full explanation: https://readmedaily.com/patterns/tree-dfs/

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
