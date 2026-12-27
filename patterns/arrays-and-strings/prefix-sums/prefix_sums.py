# Prefix sums: template. Run with `python3 prefix_sums.py`.
# Full explanation: https://readmedaily.com/patterns/prefix-sums/

from itertools import accumulate


def prefix_sums(nums):
    return [0, *accumulate(nums)]


prefix = prefix_sums([3, 1, 4, 1, 5])


def range_sum(i, j):
    return prefix[j + 1] - prefix[i]


print(range_sum(1, 3))  # 6
