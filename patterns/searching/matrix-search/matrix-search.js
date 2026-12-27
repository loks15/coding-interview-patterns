// Matrix search: template. Run with `node matrix-search.js`.
// Full explanation: https://readmedaily.com/patterns/matrix-search/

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
