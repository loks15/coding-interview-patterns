# Two pointers

<img src="diagram.svg" alt="Diagram: left and right pointers on a sorted array moving towards each other to find a pair adding up to 13" width="100%">

**Use it when** the input is sorted (or you can sort it) and you need a pair or triple that meets a condition, or when you compare a string from both ends.

**Cost:** O(n) time, O(1) extra space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`two-pointers.js`](two-pointers.js) and [`two_pointers.py`](two_pointers.py).

### JavaScript

```js
function pairWithSum(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}
console.log(pairWithSum([1, 2, 4, 6, 9, 11], 13)); // [1, 5]
```

### Python

```python
def pair_with_sum(sorted_nums, target):
    left, right = 0, len(sorted_nums) - 1
    while left < right:
        total = sorted_nums[left] + sorted_nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return None


print(pair_with_sum([1, 2, 4, 6, 9, 11], 13))  # [1, 5]
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Valid Palindrome](https://readmedaily.com/problems/valid-palindrome/) | Easy |
| [Two Sum on a Sorted Array](https://readmedaily.com/problems/two-sum-sorted-array/) | Medium |
| [3Sum](https://readmedaily.com/problems/three-sum/) | Medium |
| [Container With Most Water](https://readmedaily.com/problems/container-with-most-water/) | Medium |
| [Trapping Rain Water](https://readmedaily.com/problems/trapping-rain-water/) | Hard |

## Learn more

📖 **[Two pointers, explained in full](https://readmedaily.com/patterns/two-pointers/)**: worked examples, common mistakes and every solution in both languages.

[← Arrays and strings](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
