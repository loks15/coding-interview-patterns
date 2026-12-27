# Sliding window: template. Run with `python3 sliding_window.py`.
# Full explanation: https://readmedaily.com/patterns/sliding-window/

def max_window_sum(nums, k):
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best


print(max_window_sum([2, 1, 5, 1, 3, 2], 3))  # 9
