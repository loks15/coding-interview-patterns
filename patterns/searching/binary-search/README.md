# Binary search

<img src="diagram.svg" alt="Diagram: lo, mid and hi markers on a sorted array; the left half is discarded because the middle value is too small" width="100%">

**Use it when** the data is sorted and you need a value, its position, or where it would go.

**Cost:** O(log n) time, O(1) extra space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`binary-search.js`](binary-search.js) and [`binary_search.py`](binary_search.py).

### JavaScript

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

### Python

```python
def binary_search(sorted_nums, target):
    lo, hi = 0, len(sorted_nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if sorted_nums[mid] == target:
            return mid
        if sorted_nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


print(binary_search([1, 3, 5, 7, 9, 11, 13, 15], 11))  # 5
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Binary Search](https://readmedaily.com/problems/binary-search/) | Easy |
| [Search Insert Position](https://readmedaily.com/problems/search-insert-position/) | Easy |
| [Search in Rotated Sorted Array](https://readmedaily.com/problems/search-in-rotated-sorted-array/) | Medium |
| [Median of Two Sorted Arrays](https://readmedaily.com/problems/median-of-two-sorted-arrays/) | Hard |

## Learn more

📖 **[Binary search, explained in full](https://readmedaily.com/patterns/binary-search/)**: worked examples, common mistakes and every solution in both languages.

[← Searching](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
