# Peak finding: template. Run with `python3 peak_finding.py`.
# Full explanation: https://readmedaily.com/patterns/peak-finding/

def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1  # rising
        else:
            hi = mid  # falling, or at the peak
    return lo


print(find_peak([1, 3, 6, 8, 7, 4, 2]))  # 3
