class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefix: number[] = []
        const suffix: number[] = []
        const output: number[] = []
        
        for (let i = 0; i < nums.length; i++) {
            if (i === 0) prefix.push(1)
            else prefix[i] = prefix[i-1] * nums[i-1]
        }
        for (let i = nums.length - 1; i >= 0; i--) {
            if (i === nums.length - 1) suffix[i] = 1
            else suffix[i] = suffix[i+1] * nums[i+1]
        }
        for (let i = 0; i < nums.length; i++) {
            output[i] = prefix[i] * suffix[i]
        }
        
        return output
    }
}
