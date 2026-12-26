class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        res, count = 0, 0
        for num in nums:
            if count == 0:
                res = num
            count += (-1 if res != num else 1)
        return res
