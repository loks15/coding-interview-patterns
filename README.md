<p align="center">
  <a href="https://readmedaily.com/patterns/"><img src="assets/banner.svg" alt="Coding Interview Patterns: diagrams, templates and practice problems in JavaScript and Python" width="100%"></a>
</p>

# Coding Interview Patterns

Most coding interview questions are one of a small number of patterns in disguise. Learn to spot the pattern and you no longer have to remember hundreds of separate solutions.

<!-- generated:summary -->
**14 patterns · 49 practice problems · templates in JavaScript and Python**
<!-- /generated:summary -->

Each pattern in this repository has one diagram, the signs that point to it, its cost, a short template in JavaScript and Python that runs as it is, and a list of practice problems. Each problem links to a full step-by-step solution on [ReadMe Daily](https://readmedaily.com/patterns/).

⭐ If this helps you prepare, a star helps other people find it.

## Contents

- [Which pattern should I use?](#which-pattern-should-i-use)
- [Patterns](#patterns)
- [Big-O at a glance](#big-o-at-a-glance)
- [A four-week study plan](#a-four-week-study-plan)
- [More free resources](#more-free-resources)
- [How this repository is organised](#how-this-repository-is-organised)

## Which pattern should I use?

Read the problem statement for these phrases before you write any code.

<img src="assets/pattern-picker.svg" alt="A chart matching the wording of a problem to a pattern, such as 'the input is sorted and you need one value' to binary search" width="100%">

The [interactive roadmap](https://readmedaily.com/roadmap/) puts every pattern and problem in a suggested order.

## Patterns

Click a diagram for the pattern's templates and practice problems.

<!-- generated:gallery -->
### [Arrays and strings](patterns/arrays-and-strings/)

Techniques for getting through a list or a piece of text in a single pass.

<table>
<tr>
<td width="50%" valign="top"><a href="patterns/arrays-and-strings/hashing/"><img src="patterns/arrays-and-strings/hashing/diagram.svg" alt="Hashing diagram" width="100%"></a><br><b><a href="patterns/arrays-and-strings/hashing/">Hashing</a></b><br>Seen it before? Counts, pairs, duplicates, groups</td>
<td width="50%" valign="top"><a href="patterns/arrays-and-strings/two-pointers/"><img src="patterns/arrays-and-strings/two-pointers/diagram.svg" alt="Two pointers diagram" width="100%"></a><br><b><a href="patterns/arrays-and-strings/two-pointers/">Two pointers</a></b><br>The input is sorted and you need a pair or a triple</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="patterns/arrays-and-strings/sliding-window/"><img src="patterns/arrays-and-strings/sliding-window/diagram.svg" alt="Sliding window diagram" width="100%"></a><br><b><a href="patterns/arrays-and-strings/sliding-window/">Sliding window</a></b><br>Longest or shortest stretch, substring or subarray</td>
<td width="50%" valign="top"><a href="patterns/arrays-and-strings/prefix-sums/"><img src="patterns/arrays-and-strings/prefix-sums/diagram.svg" alt="Prefix sums diagram" width="100%"></a><br><b><a href="patterns/arrays-and-strings/prefix-sums/">Prefix sums</a></b><br>Many range sums, or subarrays that add up to k</td>
</tr>
</table>

### [Searching](patterns/searching/)

Finding a value or a boundary in sorted data without looking at every item.

<table>
<tr>
<td width="50%" valign="top"><a href="patterns/searching/binary-search/"><img src="patterns/searching/binary-search/diagram.svg" alt="Binary search diagram" width="100%"></a><br><b><a href="patterns/searching/binary-search/">Binary search</a></b><br>The input is sorted and you need one value</td>
<td width="50%" valign="top"><a href="patterns/searching/binary-search-on-answer/"><img src="patterns/searching/binary-search-on-answer/diagram.svg" alt="Binary search on the answer diagram" width="100%"></a><br><b><a href="patterns/searching/binary-search-on-answer/">Binary search on the answer</a></b><br>Smallest speed, size or capacity that still works</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="patterns/searching/peak-finding/"><img src="patterns/searching/peak-finding/diagram.svg" alt="Peak finding diagram" width="100%"></a><br><b><a href="patterns/searching/peak-finding/">Peak finding</a></b><br>Values rise and then fall, or any local maximum</td>
<td width="50%" valign="top"><a href="patterns/searching/matrix-search/"><img src="patterns/searching/matrix-search/diagram.svg" alt="Matrix search diagram" width="100%"></a><br><b><a href="patterns/searching/matrix-search/">Matrix search</a></b><br>A grid whose rows and columns are sorted</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="patterns/searching/rotated-array-search/"><img src="patterns/searching/rotated-array-search/diagram.svg" alt="Rotated sorted arrays diagram" width="100%"></a><br><b><a href="patterns/searching/rotated-array-search/">Rotated sorted arrays</a></b><br>A sorted array that has been rotated</td>
<td width="50%"></td>
</tr>
</table>

### [Stacks and linked lists](patterns/stacks-and-linked-lists/)

Problems where the order things arrive in, or the links between them, do the work.

<table>
<tr>
<td width="50%" valign="top"><a href="patterns/stacks-and-linked-lists/stack/"><img src="patterns/stacks-and-linked-lists/stack/diagram.svg" alt="Monotonic stack diagram" width="100%"></a><br><b><a href="patterns/stacks-and-linked-lists/stack/">Monotonic stack</a></b><br>Next greater item, matching brackets, undo</td>
<td width="50%" valign="top"><a href="patterns/stacks-and-linked-lists/linked-list-pointers/"><img src="patterns/stacks-and-linked-lists/linked-list-pointers/diagram.svg" alt="Fast and slow pointers diagram" width="100%"></a><br><b><a href="patterns/stacks-and-linked-lists/linked-list-pointers/">Fast and slow pointers</a></b><br>Linked list: cycles, middle, reversing in place</td>
</tr>
</table>

### [Trees](patterns/trees/)

Binary trees and binary search trees: solving each subtree with recursion, or sweeping the tree level by level.

<table>
<tr>
<td width="50%" valign="top"><a href="patterns/trees/tree-dfs/"><img src="patterns/trees/tree-dfs/diagram.svg" alt="Tree DFS diagram" width="100%"></a><br><b><a href="patterns/trees/tree-dfs/">Tree DFS</a></b><br>Binary tree: depths, paths, checking every subtree</td>
<td width="50%" valign="top"><a href="patterns/trees/tree-bfs/"><img src="patterns/trees/tree-bfs/diagram.svg" alt="Tree BFS diagram" width="100%"></a><br><b><a href="patterns/trees/tree-bfs/">Tree BFS</a></b><br>Binary tree: level by level, nearest leaf</td>
</tr>
</table>

### [Graphs and grids](patterns/graphs-and-grids/)

Exploring things that are connected, such as cells in a grid or words one letter apart, one neighbour at a time.

<table>
<tr>
<td width="50%" valign="top"><a href="patterns/graphs-and-grids/bfs-and-dfs/"><img src="patterns/graphs-and-grids/bfs-and-dfs/diagram.svg" alt="BFS and DFS diagram" width="100%"></a><br><b><a href="patterns/graphs-and-grids/bfs-and-dfs/">BFS and DFS</a></b><br>Grid or graph: shortest route, regions, spreading</td>
<td width="50%"></td>
</tr>
</table>
<!-- /generated:gallery -->

## Big-O at a glance

<!-- generated:big-o -->
| Pattern | Time | Extra space | Needs |
| --- | --- | --- | --- |
| [Hashing](patterns/arrays-and-strings/hashing/) | O(n) | O(n) | Nothing |
| [Two pointers](patterns/arrays-and-strings/two-pointers/) | O(n) | O(1) | Sorted input, or a string read from both ends |
| [Sliding window](patterns/arrays-and-strings/sliding-window/) | O(n) | O(1) to O(k) | A contiguous stretch |
| [Prefix sums](patterns/arrays-and-strings/prefix-sums/) | O(n) build, O(1) per query | O(n) | Range totals |
| [Binary search](patterns/searching/binary-search/) | O(log n) | O(1) | Sorted input |
| [Binary search on the answer](patterns/searching/binary-search-on-answer/) | O(log range × check) | O(1) | A yes/no check that flips once |
| [Peak finding](patterns/searching/peak-finding/) | O(log n) | O(1) | Neighbours that differ |
| [Matrix search](patterns/searching/matrix-search/) | O(rows + columns) | O(1) | Sorted rows and columns |
| [Rotated sorted arrays](patterns/searching/rotated-array-search/) | O(log n) | O(1) | A sorted array rotated once |
| [Monotonic stack](patterns/stacks-and-linked-lists/stack/) | O(n) | O(n) | "Next greater" or "most recent first" |
| [Fast and slow pointers](patterns/stacks-and-linked-lists/linked-list-pointers/) | O(n) | O(1) | A linked list |
| [Tree DFS](patterns/trees/tree-dfs/) | O(n) | O(height) | A tree |
| [Tree BFS](patterns/trees/tree-bfs/) | O(n) | O(width) | A tree |
| [BFS and DFS](patterns/graphs-and-grids/bfs-and-dfs/) | O(V + E) | O(V) | A grid or graph |
<!-- /generated:big-o -->

The [DSA algorithms cheat sheet](https://readmedaily.com/cheatsheets/dsa-algorithms/) puts sorting, searching and data structure costs on one page.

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

## How this repository is organised

```text
patterns/
  <group>/                  e.g. arrays-and-strings/
    README.md               the group's patterns with their diagrams
    <pattern>/              e.g. sliding-window/
      README.md             diagram, when to use it, templates, practice problems
      diagram.svg
      <pattern>.js          runnable JavaScript template
      <pattern>.py          runnable Python template
data/patterns.json          the list of groups, patterns and problems
assets/                     banner, pattern picker and social preview image
scripts/                    build and check scripts
```

Each template runs on its own: `node sliding-window.js` or `python3 sliding_window.py`. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to fix a mistake or add a pattern.

## Licence

The text and diagrams are licensed under [CC BY 4.0](LICENSE): share and adapt them freely, with a credit and a link to [readmedaily.com](https://readmedaily.com). The code is under the [MIT licence](LICENSE-CODE).
# coding-interview-patterns
# coding-interview-patterns
