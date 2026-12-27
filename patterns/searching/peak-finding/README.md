# Peak finding

<img src="diagram.svg" alt="Diagram: bars rising to 8 and then falling; the middle bar is lower than its right neighbour, so the peak lies to the right" width="100%">

**Use it when** values rise and then fall (a "mountain"), or you need any element bigger than its neighbours. The data is not sorted, but comparing the middle with its neighbour still tells you which half to keep.

**Cost:** O(log n) time.

<!-- generated:pattern -->
## Template

Both files run as they are: [`peak-finding.js`](peak-finding.js) and [`peak_finding.py`](peak_finding.py).

### JavaScript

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

### Python

```python
def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1  # rising
        else:
            hi = mid  # falling, or at the peak
    return lo


print(find_peak([1, 3, 6, 8, 7, 4, 2]))  # 3
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Peak Index in a Mountain Array](https://readmedaily.com/problems/peak-index-in-a-mountain-array/) | Easy |
| [Find Peak Element](https://readmedaily.com/problems/find-peak-element/) | Medium |
| [Find in Mountain Array](https://readmedaily.com/problems/find-in-mountain-array/) | Hard |

## Learn more

📖 **[Peak finding, explained in full](https://readmedaily.com/patterns/peak-finding/)**: worked examples, common mistakes and every solution in both languages.

[← Searching](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
