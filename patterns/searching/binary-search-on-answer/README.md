# Binary search on the answer

<img src="diagram.svg" alt="Diagram: candidate speeds 1 to 8 marked fail or pass; the first pass, 4, is the answer" width="100%">

**Use it when** the problem asks for the smallest (or largest) speed, size, capacity or time that still works, and checking one guess is easy. If a guess works, every bigger guess works too, so you can binary search the guesses.

**Cost:** O(log range × cost of one check).

<!-- generated:pattern -->
## Template

Both files run as they are: [`binary-search-on-answer.js`](binary-search-on-answer.js) and [`binary_search_on_answer.py`](binary_search_on_answer.py).

### JavaScript

```js
// Smallest value in [lo, hi] for which works(value) is true.
function firstThatWorks(lo, hi, works) {
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (works(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
// Slowest eating speed that finishes every pile within 8 hours.
const piles = [3, 6, 7, 11];
const hoursAt = (speed) =>
  piles.reduce((total, p) => total + Math.ceil(p / speed), 0);
console.log(firstThatWorks(1, 11, (s) => hoursAt(s) <= 8)); // 4
```

### Python

```python
def first_that_works(lo, hi, works):
    """Smallest value in [lo, hi] for which works(value) is true."""
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


# Slowest eating speed that finishes every pile within 8 hours.
piles = [3, 6, 7, 11]


def hours_at(speed):
    return sum(-(-p // speed) for p in piles)  # ceiling division


print(first_that_works(1, 11, lambda s: hours_at(s) <= 8))  # 4
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Arranging Coins](https://readmedaily.com/problems/arranging-coins/) | Easy |
| [Koko Eating Bananas](https://readmedaily.com/problems/koko-eating-bananas/) | Medium |
| [Split Array Largest Sum](https://readmedaily.com/problems/split-array-largest-sum/) | Hard |

## Learn more

📖 **[Binary search on the answer, explained in full](https://readmedaily.com/patterns/binary-search-on-answer/)**: worked examples, common mistakes and every solution in both languages.

[← Searching](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
