class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let windowSeen = new Set<string>()
        let L = 0
        let R = 0
        let len = 0
        let currLen = 0

        while (L <= R && R < s.length) {
            while(windowSeen.has(s[R])) {
                windowSeen.delete(s[L])
                L++
                currLen--
            }

            windowSeen.add(s[R])
            currLen++
            len = Math.max(len, currLen)
            R++
        }

        return len
    }
}
