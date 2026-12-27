<p align="center">
  <a href="https://readmedaily.com/patterns/"><img src="images/banner.svg" alt="Coding Interview Patterns: 14 patterns and 49 solved problems in JavaScript and Python" width="100%"></a>
</p>

# Coding Interview Patterns

Most coding interview questions are one of a small number of patterns in disguise. Learn to spot the pattern and you no longer have to remember hundreds of separate solutions.

This repository is a visual quick reference. Each pattern has one diagram, the signs that point to it, its cost, and a short JavaScript template you can adapt. Every template in this file runs, and `node scripts/check.mjs` checks its printed results.

For the full explanation of a pattern (worked examples, mistakes to avoid, and solutions in both **JavaScript and Python**), follow its link to [ReadMe Daily](https://readmedaily.com/patterns/).

⭐ If this helps you prepare, a star helps other people find it.

## Contents

- [Which pattern should I use?](#which-pattern-should-i-use)
- **Arrays and strings:** [Hashing](#hashing) · [Two pointers](#two-pointers) · [Sliding window](#sliding-window) · [Prefix sums](#prefix-sums)
- **Searching:** [Binary search](#binary-search) · [Binary search on the answer](#binary-search-on-the-answer) · [Peak finding](#peak-finding) · [Matrix search](#matrix-search) · [Rotated sorted arrays](#rotated-sorted-arrays)
- **Stacks and linked lists:** [Monotonic stack](#monotonic-stack) · [Fast and slow pointers](#fast-and-slow-pointers)
- **Trees:** [Tree DFS](#tree-dfs) · [Tree BFS](#tree-bfs)
- **Graphs and grids:** [BFS and DFS](#bfs-and-dfs)
- [Big-O at a glance](#big-o-at-a-glance)
- [Study plan](#a-four-week-study-plan)
- [More free resources](#more-free-resources)

## Which pattern should I use?

Read the problem statement for these phrases before you write any code.

<img src="images/pattern-picker.svg" alt="A table matching problem wording to a pattern, such as 'sorted input, one value' to binary search and 'longest substring' to sliding window" width="100%">

The [interactive roadmap](https://readmedaily.com/roadmap/) puts every pattern and problem in a suggested order.

---

## Arrays and strings

### Hashing

<img src="images/hashing.svg" alt="Diagram: scanning an array and checking a set of seen values; the second 8 is found in the set" width="100%">

**Use it when** the question is "have I seen this before?", "how many of each?" or "which items belong together?". It is the usual first improvement on a brute-force nested loop.

**Cost:** O(n) time, O(n) extra space.

```js
function hasDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}
console.log(hasDuplicate([3, 8, 1, 8])); // true
```

**Practise:** [Two Sum](https://readmedaily.com/problems/two-sum/) (easy) · [Contains Duplicate](https://readmedaily.com/problems/contains-duplicate/) (easy) · [Group Anagrams](https://readmedaily.com/problems/group-anagrams/) (medium) · [First Missing Positive](https://readmedaily.com/problems/first-missing-positive/) (hard)

📖 [Hashing, explained in full](https://readmedaily.com/patterns/hashing/)

### Two pointers

<img src="images/two-pointers.svg" alt="Diagram: left and right pointers on a sorted array moving towards each other to find a pair adding up to 13" width="100%">

**Use it when** the input is sorted (or you can sort it) and you need a pair or triple that meets a condition, or when you compare a string from both ends.

**Cost:** O(n) time, O(1) extra space.

```js
function pairWithSum(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}
console.log(pairWithSum([1, 2, 4, 6, 9, 11], 13)); // [1, 5]
```

**Practise:** [Valid Palindrome](https://readmedaily.com/problems/valid-palindrome/) (easy) · [Two Sum on a Sorted Array](https://readmedaily.com/problems/two-sum-sorted-array/) (medium) · [3Sum](https://readmedaily.com/problems/three-sum/) (medium) · [Container With Most Water](https://readmedaily.com/problems/container-with-most-water/) (medium) · [Trapping Rain Water](https://readmedaily.com/problems/trapping-rain-water/) (hard)

📖 [Two pointers, explained in full](https://readmedaily.com/patterns/two-pointers/)

### Sliding window

<img src="images/sliding-window.svg" alt="Diagram: a window of three cells moving right, dropping the value on the left and adding the value on the right" width="100%">

**Use it when** the answer is a contiguous stretch: the longest substring with some property, the shortest subarray reaching a total, or the best block of exactly k items.

**Cost:** O(n) time. Each item enters and leaves the window once.

```js
function maxWindowSum(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    best = Math.max(best, sum);
  }
  return best;
}
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3)); // 9
```

**Practise:** [Maximum Sum Subarray of Size K](https://readmedaily.com/problems/maximum-sum-subarray-of-size-k/) (easy) · [Longest Substring Without Repeating Characters](https://readmedaily.com/problems/longest-substring-without-repeating-characters/) (medium) · [Minimum Size Subarray Sum](https://readmedaily.com/problems/minimum-size-subarray-sum/) (medium) · [Minimum Window Substring](https://readmedaily.com/problems/minimum-window-substring/) (hard) · [Sliding Window Maximum](https://readmedaily.com/problems/sliding-window-maximum/) (hard)

📖 [Sliding window, explained in full](https://readmedaily.com/patterns/sliding-window/)

### Prefix sums

<img src="images/prefix-sums.svg" alt="Diagram: an array and its running totals; the sum of a range is the difference of two running totals" width="100%">

**Use it when** you are asked for many range totals, or for the number of subarrays that add up to k (combine it with a hash map). Unlike a sliding window, it copes with negative numbers.

**Cost:** O(n) to build, then O(1) per range sum.

```js
function prefixSums(nums) {
  const prefix = [0];
  for (const n of nums) prefix.push(prefix.at(-1) + n);
  return prefix;
}
const prefix = prefixSums([3, 1, 4, 1, 5]);
const rangeSum = (i, j) => prefix[j + 1] - prefix[i];
console.log(rangeSum(1, 3)); // 6
```

**Practise:** [Find Pivot Index](https://readmedaily.com/problems/find-pivot-index/) (easy) · [Subarray Sum Equals K](https://readmedaily.com/problems/subarray-sum-equals-k/) (medium) · [Shortest Subarray with Sum at Least K](https://readmedaily.com/problems/shortest-subarray-with-sum-at-least-k/) (hard)

📖 [Prefix sums, explained in full](https://readmedaily.com/patterns/prefix-sums/)

---

## Searching

### Binary search

<img src="images/binary-search.svg" alt="Diagram: lo, mid and hi markers on a sorted array; the left half is discarded because the middle value is too small" width="100%">

**Use it when** the data is sorted and you need a value, its position, or where it would go.

**Cost:** O(log n) time, O(1) extra space.

```js
function binarySearch(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1, 3, 5, 7, 9, 11, 13, 15], 11)); // 5
```

**Practise:** [Binary Search](https://readmedaily.com/problems/binary-search/) (easy) · [Search Insert Position](https://readmedaily.com/problems/search-insert-position/) (easy) · [Search in Rotated Sorted Array](https://readmedaily.com/problems/search-in-rotated-sorted-array/) (medium) · [Median of Two Sorted Arrays](https://readmedaily.com/problems/median-of-two-sorted-arrays/) (hard)

📖 [Binary search, explained in full](https://readmedaily.com/patterns/binary-search/)

### Binary search on the answer

<img src="images/binary-search-on-answer.svg" alt="Diagram: candidate speeds 1 to 8 marked fail or pass; the first pass, 4, is the answer" width="100%">

**Use it when** the problem asks for the smallest (or largest) speed, size, capacity or time that still works, and checking one guess is easy. If a guess works, every bigger guess works too, so you can binary search the guesses.

**Cost:** O(log range × cost of one check).

```js
// Smallest value in [lo, hi] for which works(value) is true.
function firstThatWorks(lo, hi, works) {
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (works(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
// Slowest eating speed that finishes every pile within 8 hours.
const piles = [3, 6, 7, 11];
const hoursAt = (speed) =>
  piles.reduce((total, p) => total + Math.ceil(p / speed), 0);
console.log(firstThatWorks(1, 11, (s) => hoursAt(s) <= 8)); // 4
```

**Practise:** [Arranging Coins](https://readmedaily.com/problems/arranging-coins/) (easy) · [Koko Eating Bananas](https://readmedaily.com/problems/koko-eating-bananas/) (medium) · [Split Array Largest Sum](https://readmedaily.com/problems/split-array-largest-sum/) (hard)

📖 [Binary search on the answer, explained in full](https://readmedaily.com/patterns/binary-search-on-answer/)

### Peak finding

<img src="images/peak-finding.svg" alt="Diagram: bars rising to 8 and then falling; the middle bar is lower than its right neighbour, so the peak lies to the right" width="100%">

**Use it when** values rise and then fall (a "mountain"), or you need any element bigger than its neighbours. The data is not sorted, but comparing the middle with its neighbour still tells you which half to keep.

**Cost:** O(log n) time.

```js
function findPeak(nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] < nums[mid + 1]) lo = mid + 1; // rising
    else hi = mid; // falling, or at the peak
  }
  return lo;
}
console.log(findPeak([1, 3, 6, 8, 7, 4, 2])); // 3
```

**Practise:** [Peak Index in a Mountain Array](https://readmedaily.com/problems/peak-index-in-a-mountain-array/) (easy) · [Find Peak Element](https://readmedaily.com/problems/find-peak-element/) (medium) · [Find in Mountain Array](https://readmedaily.com/problems/find-in-mountain-array/) (hard)

📖 [Peak finding, explained in full](https://readmedaily.com/patterns/peak-finding/)

### Matrix search

<img src="images/matrix-search.svg" alt="Diagram: a sorted 4 by 4 grid searched from the top-right corner, stepping left and down until 5 is found" width="100%">

**Use it when** a grid's rows and columns are each sorted. Start at the top-right corner: a bigger value rules out its column, and a smaller one rules out its row.

**Cost:** O(rows + columns) time.

```js
function searchMatrix(grid, target) {
  let row = 0;
  let col = grid[0].length - 1;
  while (row < grid.length && col >= 0) {
    const value = grid[row][col];
    if (value === target) return [row, col];
    if (value > target) col--; // too big: go left
    else row++; // too small: go down
  }
  return null;
}
const grid = [
  [1, 4, 7, 11],
  [2, 5, 8, 12],
  [3, 6, 9, 16],
  [10, 13, 14, 17],
];
console.log(searchMatrix(grid, 5)); // [1, 1]
```

**Practise:** [Count Negative Numbers in a Sorted Matrix](https://readmedaily.com/problems/count-negatives-in-a-sorted-matrix/) (easy) · [Search a 2D Matrix II](https://readmedaily.com/problems/search-a-2d-matrix-ii/) (medium) · [Kth Smallest Element in a Sorted Matrix](https://readmedaily.com/problems/kth-smallest-in-a-sorted-matrix/) (hard)

📖 [Matrix search, explained in full](https://readmedaily.com/patterns/matrix-search/)

### Rotated sorted arrays

<img src="images/rotated-array-search.svg" alt="Diagram: bars rising, a single drop, then rising again; the minimum sits just after the drop" width="100%">

**Use it when** a sorted array has been rotated, for example `[4, 5, 6, 7, 0, 1, 2]`. One half of any split is still properly sorted; compare the middle with the end to see which side holds the drop.

**Cost:** O(log n) time. Duplicates can hide the drop and push the worst case to O(n).

```js
function findMin(nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] > nums[hi]) lo = mid + 1; // drop is right of mid
    else hi = mid;
  }
  return nums[lo];
}
console.log(findMin([4, 5, 6, 7, 0, 1, 2])); // 0
```

**Practise:** [Check if Array Is Sorted and Rotated](https://readmedaily.com/problems/check-if-array-is-sorted-and-rotated/) (easy) · [Find Minimum in Rotated Sorted Array](https://readmedaily.com/problems/find-minimum-in-rotated-sorted-array/) (medium) · [Find Minimum in Rotated Sorted Array II](https://readmedaily.com/problems/find-minimum-in-rotated-sorted-array-ii/) (hard)

📖 [Rotated sorted arrays, explained in full](https://readmedaily.com/patterns/rotated-array-search/)

---

## Stacks and linked lists

### Monotonic stack

<img src="images/stack.svg" alt="Diagram: daily temperatures with a stack of unsettled days; 72 pops 69 and 71 because it is their next warmer day" width="100%">

**Use it when** you need the next greater or smaller item for every position, or when the latest unfinished thing must be dealt with first (matching brackets, undo).

**Cost:** O(n) time. Each index is pushed and popped at most once.

```js
function daysUntilWarmer(temps) {
  const wait = new Array(temps.length).fill(0);
  const stack = []; // indexes whose temperatures are falling
  temps.forEach((t, i) => {
    while (stack.length && temps[stack.at(-1)] < t) {
      const j = stack.pop();
      wait[j] = i - j;
    }
    stack.push(i);
  });
  return wait;
}
console.log(daysUntilWarmer([73, 74, 75, 71, 69, 72, 76])); // [1, 1, 4, 2, 1, 1, 0]
```

**Practise:** [Valid Parentheses](https://readmedaily.com/problems/valid-parentheses/) (easy) · [Daily Temperatures](https://readmedaily.com/problems/daily-temperatures/) (medium) · [Largest Rectangle in Histogram](https://readmedaily.com/problems/largest-rectangle-in-histogram/) (hard)

📖 [Stack and monotonic stack, explained in full](https://readmedaily.com/patterns/stack/)

### Fast and slow pointers

<img src="images/linked-list-pointers.svg" alt="Diagram: a linked list from 1 to 6 whose last node points back to 3, with a slow pointer moving one step and a fast pointer moving two" width="100%">

**Use it when** a linked list question asks about cycles, the middle node or the k-th node from the end. Reversing links in place and a dummy head node are the other two tools to keep beside it.

**Cost:** O(n) time, O(1) extra space.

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

**Practise:** [Reverse Linked List](https://readmedaily.com/problems/reverse-linked-list/) (easy) · [Linked List Cycle II](https://readmedaily.com/problems/linked-list-cycle-ii/) (medium) · [Reverse Nodes in k-Group](https://readmedaily.com/problems/reverse-nodes-in-k-group/) (hard)

📖 [Linked list pointer techniques, explained in full](https://readmedaily.com/patterns/linked-list-pointers/)

---

## Trees

### Tree DFS

<img src="images/tree-dfs.svg" alt="Diagram: a binary search tree numbered in pre-order visit order, with its pre-order, in-order and post-order sequences" width="100%">

**Use it when** the answer for a node depends on the answers for its subtrees (depth, path sums, balance), or when a limit has to be passed down (checking a binary search tree).

**Cost:** O(n) time, O(height) stack space.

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

**Practise:** [Maximum Depth of Binary Tree](https://readmedaily.com/problems/maximum-depth-of-binary-tree/) (easy) · [Validate Binary Search Tree](https://readmedaily.com/problems/validate-binary-search-tree/) (medium) · [Binary Tree Maximum Path Sum](https://readmedaily.com/problems/binary-tree-maximum-path-sum/) (hard)

📖 [Tree DFS, explained in full](https://readmedaily.com/patterns/tree-dfs/)

### Tree BFS

<img src="images/tree-bfs.svg" alt="Diagram: a binary tree with each level shaded in its own colour and listed as level 0, level 1 and level 2" width="100%">

**Use it when** the question talks about levels: each level's values, averages or right-most node, zigzag order, or the nearest leaf.

**Cost:** O(n) time, O(width) queue space.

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

**Practise:** [Minimum Depth of Binary Tree](https://readmedaily.com/problems/minimum-depth-of-binary-tree/) (easy) · [Binary Tree Level Order Traversal](https://readmedaily.com/problems/binary-tree-level-order-traversal/) (medium) · [Serialize and Deserialize Binary Tree](https://readmedaily.com/problems/serialize-and-deserialize-binary-tree/) (hard)

📖 [Tree BFS, explained in full](https://readmedaily.com/patterns/tree-bfs/)

---

## Graphs and grids

### BFS and DFS

<img src="images/bfs-and-dfs.svg" alt="Diagram: a grid with walls where every open cell shows its distance in steps from the start" width="100%">

**Use it when** you move around a grid or graph. Breadth-first search gives the shortest route when every step costs the same; depth-first search is simpler for counting or filling connected regions.

**Cost:** O(cells) or O(vertices + edges) time.

```js
function shortestPath(grid, [startRow, startCol], [goalRow, goalCol]) {
  const dist = grid.map((row) => Array.from(row, () => -1));
  const queue = [[startRow, startCol]];
  dist[startRow][startCol] = 0;
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    if (r === goalRow && c === goalCol) return dist[r][c];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (grid[nr]?.[nc] !== "." || dist[nr][nc] !== -1) continue;
      dist[nr][nc] = dist[r][c] + 1;
      queue.push([nr, nc]);
    }
  }
  return -1;
}
// "." is open, "#" is a wall.
const maze = ["..#.", "..#.", "...."];
console.log(shortestPath(maze, [0, 0], [0, 3])); // 7
```

**Practise:** [Flood Fill](https://readmedaily.com/problems/flood-fill/) (easy) · [Number of Islands](https://readmedaily.com/problems/number-of-islands/) (medium) · [Rotting Oranges](https://readmedaily.com/problems/rotting-oranges/) (medium) · [Word Ladder](https://readmedaily.com/problems/word-ladder/) (hard)

📖 [BFS and DFS, explained in full](https://readmedaily.com/patterns/bfs-and-dfs/)

To watch these searches run step by step, try the [algorithm visualiser](https://readmedaily.com/visualiser/).

---

## Big-O at a glance

| Pattern | Time | Extra space | Needs |
| --- | --- | --- | --- |
| Hashing | O(n) | O(n) | Nothing |
| Two pointers | O(n) | O(1) | Sorted input, or a string read from both ends |
| Sliding window | O(n) | O(1) to O(k) | A contiguous stretch |
| Prefix sums | O(n) build, O(1) per query | O(n) | Range totals |
| Binary search | O(log n) | O(1) | Sorted input |
| Binary search on the answer | O(log range × check) | O(1) | A yes/no check that flips once |
| Peak finding | O(log n) | O(1) | Neighbours that differ |
| Matrix search | O(rows + columns) | O(1) | Sorted rows and columns |
| Rotated sorted arrays | O(log n) | O(1) | A sorted array rotated once |
| Monotonic stack | O(n) | O(n) | "Next greater" or "most recent first" |
| Fast and slow pointers | O(n) | O(1) | A linked list |
| Tree DFS | O(n) | O(height) | A tree |
| Tree BFS | O(n) | O(width) | A tree |
| BFS and DFS | O(V + E) | O(V) | A grid or graph |

The [DSA algorithms cheat sheet](https://readmedaily.com/cheatsheets/dsa-algorithms/) has the sorting, searching and data structure costs on one page.

## A four-week study plan

| Week | Patterns | Goal |
| --- | --- | --- |
| 1 | Hashing, two pointers, sliding window, prefix sums | Solve every easy problem without hints |
| 2 | Binary search and its four variants | Write the loop without off-by-one errors |
| 3 | Monotonic stack, linked list pointers, tree DFS, tree BFS | Explain each solution out loud |
| 4 | BFS and DFS, then mixed practice | Name the pattern within two minutes of reading a problem |

## More free resources

All on [ReadMe Daily](https://readmedaily.com):

- [Patterns](https://readmedaily.com/patterns/): every pattern in this repository, in depth
- [Roadmap](https://readmedaily.com/roadmap/): what to learn, in what order
- [Algorithm visualiser](https://readmedaily.com/visualiser/): sorting, searching and pathfinding, animated step by step
- [Interview questions](https://readmedaily.com/interview-questions/): JavaScript, Python, system design and company guides
- [Cheat sheets](https://readmedaily.com/cheatsheets/): JavaScript, Python, SQL, React and more
- [Version directory](https://readmedaily.com/versions/): release and end-of-life dates for Python, Node.js, Java, React and others

## Contributing

Spotted a mistake, or want another pattern covered? [Open an issue](../../issues). Pull requests that fix errors are welcome. If you change a template, run `node scripts/check.mjs` (Node.js 20 or later) before you send it.

## Licence

The text and diagrams are licensed under [CC BY 4.0](LICENSE): share and adapt them freely, with a credit and a link to [readmedaily.com](https://readmedaily.com). The code templates are under the [MIT licence](LICENSE-CODE).
