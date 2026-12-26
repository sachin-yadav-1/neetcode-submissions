class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     * -4,-1,-1,0,1,2
     * 
     * i + j + k = 0
     * i + j = -k
     */
    threeSum(nums: number[]): number[][] {
        const sorted = nums.sort((a: number, b: number) => a - b)
        const res = [] 
        const seenPairs = new Set<string>()
        for (let i = 0; i < sorted.length; i++) {
            if (i > 0 && sorted[i] === sorted[i - 1]) continue
            const target = -sorted[i]
            const pairs = this.targetSumIndices(sorted,target,i)
            for (let [j,k] of pairs) {
                if (j && k) {
                    const pair = [sorted[i],sorted[j],sorted[k]]
                        .sort((a,b) => a-b)
                        .join('-')

                    if (!seenPairs.has(pair)) {
                        res.push([sorted[i],sorted[j],sorted[k]])
                        seenPairs.add(pair)
                    }
                }
            }
        }
        return res;
    }

    targetSumIndices(nums: number[], target: number, currIdx: number): number[][] {
        let L = currIdx + 1; let R = nums.length - 1;
        const pairs = []
        while(L < R) {
            if (nums[L] + nums[R] < target) L++;
            else if (nums[L] + nums[R] > target) R--;
            else {
                pairs.push([L,R])
                L++
                R--
            }
        }
        return pairs
    }
}
