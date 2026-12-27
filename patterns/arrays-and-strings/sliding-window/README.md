# Sliding window

<img src="diagram.svg" alt="Diagram: a window of three cells moving right, dropping the value on the left and adding the value on the right" width="100%">

**Use it when** the answer is a contiguous stretch: the longest substring with some property, the shortest subarray reaching a total, or the best block of exactly k items.

**Cost:** O(n) time. Each item enters and leaves the window once.

<!-- generated:pattern -->
## Template

Both files run as they are: [`sliding-window.js`](sliding-window.js) and [`sliding_window.py`](sliding_window.py).

### JavaScript

```js
function maxWindowSum(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    best = Math.max(best, sum);
  }
  return best;
}
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3)); // 9
```

### Python

```python
def max_window_sum(nums, k):
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best


print(max_window_sum([2, 1, 5, 1, 3, 2], 3))  # 9
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Maximum Sum Subarray of Size K](https://readmedaily.com/problems/maximum-sum-subarray-of-size-k/) | Easy |
| [Longest Substring Without Repeating Characters](https://readmedaily.com/problems/longest-substring-without-repeating-characters/) | Medium |
| [Minimum Size Subarray Sum](https://readmedaily.com/problems/minimum-size-subarray-sum/) | Medium |
| [Minimum Window Substring](https://readmedaily.com/problems/minimum-window-substring/) | Hard |
| [Sliding Window Maximum](https://readmedaily.com/problems/sliding-window-maximum/) | Hard |

## Learn more

📖 **[Sliding window, explained in full](https://readmedaily.com/patterns/sliding-window/)**: worked examples, common mistakes and every solution in both languages.

[← Arrays and strings](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
