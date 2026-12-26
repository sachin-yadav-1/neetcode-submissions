class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let i = 0; let j = s.length - 1;
        while (i < j) {
            while (i < j && !this.alphaNum(s[i])) i++
            while (j > i && !this.alphaNum(s[j])) j--
            if (s[i].toLowerCase() !== s[j].toLowerCase()) return false
            i++
            j--
        }

        return true
    }

    alphaNum(c: string) {
        return (
            (c >= 'A' && c <= 'Z') ||
            (c >= 'a' && c <= 'z') ||
            (c >= '0' && c <= '9') 
        )
    }
}
