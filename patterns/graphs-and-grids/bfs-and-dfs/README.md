# BFS and DFS

<img src="diagram.svg" alt="Diagram: a grid with walls where every open cell shows its distance in steps from the start" width="100%">

**Use it when** you move around a grid or graph. Breadth-first search gives the shortest route when every step costs the same; depth-first search is simpler for counting or filling connected regions.

**Cost:** O(cells) or O(vertices + edges) time.

<!-- generated:pattern -->
## Template

Both files run as they are: [`bfs-and-dfs.js`](bfs-and-dfs.js) and [`bfs_and_dfs.py`](bfs_and_dfs.py).

### JavaScript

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

### Python

```python
from collections import deque


def shortest_path(grid, start, goal):
    rows, cols = len(grid), len(grid[0])
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if (r, c) == goal:
            return dist[(r, c)]
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols \
                    and grid[nr][nc] == "." and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1


# "." is open, "#" is a wall.
maze = ["..#.", "..#.", "...."]
print(shortest_path(maze, (0, 0), (0, 3)))  # 7
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Flood Fill](https://readmedaily.com/problems/flood-fill/) | Easy |
| [Number of Islands](https://readmedaily.com/problems/number-of-islands/) | Medium |
| [Rotting Oranges](https://readmedaily.com/problems/rotting-oranges/) | Medium |
| [Word Ladder](https://readmedaily.com/problems/word-ladder/) | Hard |

## Learn more

📖 **[BFS and DFS, explained in full](https://readmedaily.com/patterns/bfs-and-dfs/)**: worked examples, common mistakes and every solution in both languages.

[← Graphs and grids](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
