# Rotated sorted arrays

<img src="diagram.svg" alt="Diagram: bars rising, a single drop, then rising again; the minimum sits just after the drop" width="100%">

**Use it when** a sorted array has been rotated, for example `[4, 5, 6, 7, 0, 1, 2]`. One half of any split is still properly sorted; compare the middle with the end to see which side holds the drop.

**Cost:** O(log n) time. Duplicates can hide the drop and push the worst case to O(n).

<!-- generated:pattern -->
## Template

Both files run as they are: [`rotated-array-search.js`](rotated-array-search.js) and [`rotated_array_search.py`](rotated_array_search.py).

### JavaScript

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

### Python

```python
def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1  # drop is right of mid
        else:
            hi = mid
    return nums[lo]


print(find_min([4, 5, 6, 7, 0, 1, 2]))  # 0
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Check if Array Is Sorted and Rotated](https://readmedaily.com/problems/check-if-array-is-sorted-and-rotated/) | Easy |
| [Find Minimum in Rotated Sorted Array](https://readmedaily.com/problems/find-minimum-in-rotated-sorted-array/) | Medium |
| [Find Minimum in Rotated Sorted Array II](https://readmedaily.com/problems/find-minimum-in-rotated-sorted-array-ii/) | Hard |

## Learn more

📖 **[Rotated sorted arrays, explained in full](https://readmedaily.com/patterns/rotated-array-search/)**: worked examples, common mistakes and every solution in both languages.

[← Searching](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
