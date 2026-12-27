class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let maxSum = nums[0]
        let currSum = 0

        let i = 0
        while (i < nums.length) {
            currSum = Math.max(currSum, 0)
            currSum += nums[i]
            maxSum = Math.max(currSum, maxSum)
            i++
        }

        return maxSum
    }
}
