# Fast and slow pointers

<img src="diagram.svg" alt="Diagram: a linked list from 1 to 6 whose last node points back to 3, with a slow pointer moving one step and a fast pointer moving two" width="100%">

**Use it when** a linked list question asks about cycles, the middle node or the k-th node from the end. Reversing links in place and a dummy head node are the other two tools to keep beside it.

**Cost:** O(n) time, O(1) extra space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`linked-list-pointers.js`](linked-list-pointers.js) and [`linked_list_pointers.py`](linked_list_pointers.py).

### JavaScript

```js
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
// Build 1 → 2 → 3 → 4 → 5 → 6, then point 6 back at 3.
const nodes = [1, 2, 3, 4, 5, 6].map((val) => ({ val, next: null }));
nodes.forEach((node, i) => (node.next = nodes[i + 1] ?? null));
nodes[5].next = nodes[2];
console.log(hasCycle(nodes[0])); // true
```

### Python

```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


# Build 1 -> 2 -> 3 -> 4 -> 5 -> 6, then point 6 back at 3.
nodes = [Node(val) for val in range(1, 7)]
for node, following in zip(nodes, nodes[1:]):
    node.next = following
nodes[5].next = nodes[2]
print(has_cycle(nodes[0]))  # True
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Reverse Linked List](https://readmedaily.com/problems/reverse-linked-list/) | Easy |
| [Linked List Cycle II](https://readmedaily.com/problems/linked-list-cycle-ii/) | Medium |
| [Reverse Nodes in k-Group](https://readmedaily.com/problems/reverse-nodes-in-k-group/) | Hard |

## Learn more

📖 **[Fast and slow pointers, explained in full](https://readmedaily.com/patterns/linked-list-pointers/)**: worked examples, common mistakes and every solution in both languages.

[← Stacks and linked lists](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
