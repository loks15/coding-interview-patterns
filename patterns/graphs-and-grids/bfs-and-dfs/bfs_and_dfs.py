# BFS and DFS: template. Run with `python3 bfs_and_dfs.py`.
# Full explanation: https://readmedaily.com/patterns/bfs-and-dfs/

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
