class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let L = 0, R = 0;
        let wCharFreq = new Map<string, number>()
        let res = 0;

        while (L <= R && R < s.length) {
            const currChar = s[R]
            const wLen = R - L + 1
            wCharFreq.set(currChar, (wCharFreq.get(currChar) || 0) + 1)
            const mostFreqCount = this.getMaxFreq(wCharFreq)
            
            if (wLen - mostFreqCount > k) {
                wCharFreq.set(
                    s[L], 
                    Math.max(
                        0, 
                        (wCharFreq.get(s[L]) || 0) - 1
                    )
                )
                L++
            } else {
                res = Math.max(res, wLen)
            }
            R++
        }

        return res
    }

    getMaxFreq(wCharFreq:Map<string, number>): number {
        let max = 0
        for (let [_,v] of wCharFreq) max = Math.max(max, v)
        return max
    }
}