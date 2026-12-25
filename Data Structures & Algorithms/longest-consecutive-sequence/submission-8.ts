class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const uniq = new Set(nums)

        let count = 0
        let longestSeq = 0

        for (let num of uniq) {
            if (uniq.has(num - 1)) continue
            
            let j = num
            while (uniq.has(j)) {
                count++
                j++
            }
            
            longestSeq = Math.max(count, longestSeq)
            count = 0
        }
        
        return longestSeq
    }
}
