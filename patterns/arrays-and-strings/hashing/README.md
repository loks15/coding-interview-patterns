# Hashing

<img src="diagram.svg" alt="Diagram: scanning an array and checking a set of seen values; the second 8 is found in the set" width="100%">

**Use it when** the question is "have I seen this before?", "how many of each?" or "which items belong together?". It is the usual first improvement on a brute-force nested loop.

**Cost:** O(n) time, O(n) extra space.

<!-- generated:pattern -->
## Template

Both files run as they are: [`hashing.js`](hashing.js) and [`hashing.py`](hashing.py).

### JavaScript

```js
function hasDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}
console.log(hasDuplicate([3, 8, 1, 8])); // true
```

### Python

```python
def has_duplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False


print(has_duplicate([3, 8, 1, 8]))  # True
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Two Sum](https://readmedaily.com/problems/two-sum/) | Easy |
| [Contains Duplicate](https://readmedaily.com/problems/contains-duplicate/) | Easy |
| [Group Anagrams](https://readmedaily.com/problems/group-anagrams/) | Medium |
| [First Missing Positive](https://readmedaily.com/problems/first-missing-positive/) | Hard |

## Learn more

📖 **[Hashing, explained in full](https://readmedaily.com/patterns/hashing/)**: worked examples, common mistakes and every solution in both languages.

[← Arrays and strings](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
