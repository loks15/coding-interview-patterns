# Fast and slow pointers: template. Run with `python3 linked_list_pointers.py`.
# Full explanation: https://readmedaily.com/patterns/linked-list-pointers/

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
