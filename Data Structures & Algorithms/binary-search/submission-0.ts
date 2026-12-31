class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let L = 0;
        let R = nums.length - 1;

        while (L <= R) {
            const mid = Math.floor((L + R) / 2)
            if (target < nums[mid]) R = mid - 1
            else if (target > nums[mid]) L = mid + 1
            else return mid
        }

        return -1
    }
}
