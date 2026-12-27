# Matrix search: template. Run with `python3 matrix_search.py`.
# Full explanation: https://readmedaily.com/patterns/matrix-search/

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
