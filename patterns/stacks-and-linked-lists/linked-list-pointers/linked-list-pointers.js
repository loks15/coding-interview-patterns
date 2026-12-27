// Fast and slow pointers: template. Run with `node linked-list-pointers.js`.
// Full explanation: https://readmedaily.com/patterns/linked-list-pointers/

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
