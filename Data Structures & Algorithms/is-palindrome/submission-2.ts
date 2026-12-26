class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const trimmed = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
        let i = 0
        let j = trimmed.length - 1

        while (i < j) {
            if (trimmed[i] !== trimmed[j]) return false
            i++
            j--
        }

        return true
    }
}
