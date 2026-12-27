# Prefix sums

<img src="diagram.svg" alt="Diagram: an array and its running totals; the sum of a range is the difference of two running totals" width="100%">

**Use it when** you are asked for many range totals, or for the number of subarrays that add up to k (combine it with a hash map). Unlike a sliding window, it copes with negative numbers.

**Cost:** O(n) to build, then O(1) per range sum.

<!-- generated:pattern -->
## Template

Both files run as they are: [`prefix-sums.js`](prefix-sums.js) and [`prefix_sums.py`](prefix_sums.py).

### JavaScript

```js
function prefixSums(nums) {
  const prefix = [0];
  for (const n of nums) prefix.push(prefix.at(-1) + n);
  return prefix;
}
const prefix = prefixSums([3, 1, 4, 1, 5]);
const rangeSum = (i, j) => prefix[j + 1] - prefix[i];
console.log(rangeSum(1, 3)); // 6
```

### Python

```python
from itertools import accumulate


def prefix_sums(nums):
    return [0, *accumulate(nums)]


prefix = prefix_sums([3, 1, 4, 1, 5])


def range_sum(i, j):
    return prefix[j + 1] - prefix[i]


print(range_sum(1, 3))  # 6
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Find Pivot Index](https://readmedaily.com/problems/find-pivot-index/) | Easy |
| [Subarray Sum Equals K](https://readmedaily.com/problems/subarray-sum-equals-k/) | Medium |
| [Shortest Subarray with Sum at Least K](https://readmedaily.com/problems/shortest-subarray-with-sum-at-least-k/) | Hard |

## Learn more

📖 **[Prefix sums, explained in full](https://readmedaily.com/patterns/prefix-sums/)**: worked examples, common mistakes and every solution in both languages.

[← Arrays and strings](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
