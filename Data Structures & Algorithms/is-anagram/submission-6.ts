class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false
	
        const sCharCount = new Map<string, number>()
        const tCharCount = new Map<string, number>()
        
        for (let i = 0; i < s.length; i++) {
            sCharCount.set(
                s[i],
                (sCharCount.get(s[i]) || 0) + 1
            )
            tCharCount.set(
                t[i],
                (tCharCount.get(t[i]) || 0) + 1
            )
        }
        
        for (let [k, v] of sCharCount) {
            if (tCharCount.get(k) !== v) return false
        }
        
        return true
    }
}
