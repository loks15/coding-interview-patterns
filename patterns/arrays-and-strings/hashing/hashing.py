# Hashing: template. Run with `python3 hashing.py`.
# Full explanation: https://readmedaily.com/patterns/hashing/

def has_duplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False


print(has_duplicate([3, 8, 1, 8]))  # True
