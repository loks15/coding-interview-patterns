# Monotonic stack: template. Run with `python3 stack.py`.
# Full explanation: https://readmedaily.com/patterns/stack/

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
