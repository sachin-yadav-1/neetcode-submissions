class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false
        
        const wFreq = new Map<string, number>()
        const s1Freq = new Map<string, number>()
        const wLen = s1.length

        for (let i = 0; i < s1.length; i++) {
            s1Freq.set(s1[i], (s1Freq.get(s1[i]) || 0) + 1)
        }

        console.log("s1Freq: ", s1Freq)

        for (let i = 0; i < wLen; i++) {
            wFreq.set(
                s2[i],
                (wFreq.get(s2[i]) || 0) + 1
            )
        }
        console.log("wFreq: ", wFreq)
        console.log("==================")
        
        let L = 0, R = L + wLen - 1;
        while(R < s2.length) {
            console.log("L: ", L, "R: ", R, "wFreq: ", wFreq)
            let hasPermutation = true
            for (let [k,v] of wFreq.entries()) {
                console.log(k,v)
                if (s1Freq.get(k) !== v) {
                    hasPermutation = false

                    const leftChar = s2[L];
                    const leftVal = wFreq.get(leftChar) || 0
                    const updatedVal = Math.max(0, leftVal - 1)
                    if (updatedVal <= 0) wFreq.delete(leftChar)
                    else wFreq.set(leftChar, updatedVal)

                    L++
                    R++
                    wFreq.set(s2[R], (wFreq.get(s2[R]) || 0) + 1)
                    break
                }
            }
            if (hasPermutation) return true

        }

        return false
    }
}
