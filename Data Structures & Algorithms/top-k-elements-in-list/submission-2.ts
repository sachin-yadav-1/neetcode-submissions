class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqCounter = new Map<number, number[]>()
	
        for (const num of nums) {
            const [_, count = 0] = freqCounter.get(num) || []
            if (freqCounter.has(num)) freqCounter.set(num, [num, count + 1])
            else freqCounter.set(num, [num, 1])
        }
        
        const sortedByFreq = 
            Array.from(freqCounter.values()).sort((a,b) => b[1] - a[1])
        
        let i = 0
        const res = []
        while (i < k) {
            if(sortedByFreq[i]) res.push(sortedByFreq[i][0])
            i++
        }
        
        return res
    }
}
