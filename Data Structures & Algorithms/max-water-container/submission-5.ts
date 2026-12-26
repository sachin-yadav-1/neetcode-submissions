class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     * 
     */
    maxArea(heights: number[]): number {
        let L = 0; let R = heights.length-1;
        let maxWater = 0;
        while (L < R) {
            const water = (R-L) * Math.min(heights[L], heights[R]);
            maxWater = Math.max(maxWater, water)
            if (heights[L] < heights[R]) L++
            else if (heights[L] > heights[R]) R--
            else L++
        }
        return maxWater
    }
}
