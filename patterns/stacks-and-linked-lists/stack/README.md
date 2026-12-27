# Monotonic stack

<img src="diagram.svg" alt="Diagram: daily temperatures with a stack of unsettled days; 72 pops 69 and 71 because it is their next warmer day" width="100%">

**Use it when** you need the next greater or smaller item for every position, or when the latest unfinished thing must be dealt with first (matching brackets, undo).

**Cost:** O(n) time. Each index is pushed and popped at most once.

<!-- generated:pattern -->
## Template

Both files run as they are: [`stack.js`](stack.js) and [`stack.py`](stack.py).

### JavaScript

```js
function daysUntilWarmer(temps) {
  const wait = new Array(temps.length).fill(0);
  const stack = []; // indexes whose temperatures are falling
  temps.forEach((t, i) => {
    while (stack.length && temps[stack.at(-1)] < t) {
      const j = stack.pop();
      wait[j] = i - j;
    }
    stack.push(i);
  });
  return wait;
}
console.log(daysUntilWarmer([73, 74, 75, 71, 69, 72, 76])); // [1, 1, 4, 2, 1, 1, 0]
```

### Python

```python
def days_until_warmer(temps):
    wait = [0] * len(temps)
    stack = []  # indexes whose temperatures are falling
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            wait[j] = i - j
        stack.append(i)
    return wait


print(days_until_warmer([73, 74, 75, 71, 69, 72, 76]))  # [1, 1, 4, 2, 1, 1, 0]
```

## Practise

Each problem is solved step by step in JavaScript and Python on ReadMe Daily.

| Problem | Difficulty |
| --- | --- |
| [Valid Parentheses](https://readmedaily.com/problems/valid-parentheses/) | Easy |
| [Daily Temperatures](https://readmedaily.com/problems/daily-temperatures/) | Medium |
| [Largest Rectangle in Histogram](https://readmedaily.com/problems/largest-rectangle-in-histogram/) | Hard |

## Learn more

📖 **[Monotonic stack, explained in full](https://readmedaily.com/patterns/stack/)**: worked examples, common mistakes and every solution in both languages.

[← Stacks and linked lists](../) · [All patterns](../../../README.md#patterns)
<!-- /generated:pattern -->
