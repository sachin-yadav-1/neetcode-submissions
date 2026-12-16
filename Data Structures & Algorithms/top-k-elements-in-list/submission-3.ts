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
        
        const freqArr = new Array(nums.length) 
        for(const v of freqCounter.values()) {
            const [key, count] = v
            freqArr[count] = freqArr[count] || []
            freqArr[count].push(key)
        }


        const res = []
        let count = 0

        for(let i = freqArr.length - 1; i >= 0 && count < k; i--) {
            if(freqArr[i]) {
                for (let j = 0; j < freqArr[i].length; j++) {
                    res.push(freqArr[i][j])
                    count++
                    if(res.length === k) break
                }
            }
        }
        
        return res
    }
}
