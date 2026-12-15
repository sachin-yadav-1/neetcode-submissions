class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
    	const pair = new Map<number, number>()
	
        for(let i = 0; i < nums.length; i++) {
            const num = nums[i]
            if (pair.has(num)) return [i, pair.get(num)]
            pair.set(target - num, i)
        }
        
        return []
    }
}
