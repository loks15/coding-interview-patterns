# Rotated sorted arrays: template. Run with `python3 rotated_array_search.py`.
# Full explanation: https://readmedaily.com/patterns/rotated-array-search/

def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1  # drop is right of mid
        else:
            hi = mid
    return nums[lo]


print(find_min([4, 5, 6, 7, 0, 1, 2]))  # 0
