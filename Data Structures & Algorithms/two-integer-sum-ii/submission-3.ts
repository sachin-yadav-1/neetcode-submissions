class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let L = 0; let R = numbers.length-1;
        while (L < R) {
            const l = numbers[L]
            const r = numbers[R]
            
            if (l + r > target) R--
            else if (l + r < target) L++
            else break
        }
        return [L+1, R+1]
    }
}
