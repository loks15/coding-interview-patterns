# Tree BFS: template. Run with `python3 tree_bfs.py`.
# Full explanation: https://readmedaily.com/patterns/tree-bfs/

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
