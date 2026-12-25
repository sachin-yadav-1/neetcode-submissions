class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const sorted = nums.sort((a: number, b: number) => a - b)
        let count = 0
        let longestSeq = 0
	
        for (let i = 0; i < sorted.length; i++) {
            if (sorted[i] === sorted[i-1]) continue
            else if (i == 0 || sorted[i] - sorted[i-1] === 1) count++
            else count = 1
            
            longestSeq = Math.max(count, longestSeq)
        }
        
        return longestSeq
    }
}
