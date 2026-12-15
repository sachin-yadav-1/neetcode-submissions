class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map()
        
        for (let i = 0; i < strs.length; i++) {
            const sorted = strs[i].split('').sort().join('')
            if(!anagrams.get(sorted)) anagrams.set(sorted, [])
            anagrams.get(sorted).push(strs[i])
        }
        
        return [...anagrams.values()]
    }
}
