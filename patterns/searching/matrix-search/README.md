# Matrix search

<img src="diagram.svg" alt="Diagram: a sorted 4 by 4 grid searched from the top-right corner, stepping left and down until 5 is found" width="100%">

**Use it when** a grid's rows and columns are each sorted. Start at the top-right corner: a bigger value rules out its column, and a smaller one rules out its row.

**Cost:** O(rows + columns) time.

<!-- generated:pattern -->
## Template

Both files run as they are: [`matrix-search.js`](matrix-search.js) and [`matrix_search.py`](matrix_search.py).

### JavaScript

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

### Python

```python
def search_matrix(grid, target):
    row, col = 0, len(grid[0]) - 1
    while row < len(grid) and col >= 0:
        value = grid[row][col]
        if value == target:
            return [row, col]
        if value > target:
            col -= 1  # too big: go left
        else:
            row += 1  # too small: go down
    return None


grid = [
    [1, 4, 7, 11],
    [2, 5, 8, 12],
    [3, 6, 9, 16],
    [10, 13, 14, 17],
]
print(search_matrix(grid, 5))  # [1, 1]
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Count Negative Numbers in a Sorted Matrix](https://readmedaily.com/problems/count-negatives-in-a-sorted-matrix/) | Easy |
| [Search a 2D Matrix II](https://readmedaily.com/problems/search-a-2d-matrix-ii/) | Medium |
| [Kth Smallest Element in a Sorted Matrix](https://readmedaily.com/problems/kth-smallest-in-a-sorted-matrix/) | Hard |

## Learn more

📖 **[Matrix search, explained in full](https://readmedaily.com/patterns/matrix-search/)**: worked examples, common mistakes and every solution in both languages.

[← Searching](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
