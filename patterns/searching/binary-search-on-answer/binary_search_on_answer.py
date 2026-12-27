# Binary search on the answer: template. Run with `python3 binary_search_on_answer.py`.
# Full explanation: https://readmedaily.com/patterns/binary-search-on-answer/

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
