# Two pointers: template. Run with `python3 two_pointers.py`.
# Full explanation: https://readmedaily.com/patterns/two-pointers/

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
