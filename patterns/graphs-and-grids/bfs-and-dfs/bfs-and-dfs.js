// BFS and DFS: template. Run with `node bfs-and-dfs.js`.
// Full explanation: https://readmedaily.com/patterns/bfs-and-dfs/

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
