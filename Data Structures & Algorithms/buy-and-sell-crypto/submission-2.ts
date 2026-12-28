class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let L = 0
        let R = Math.min(1, prices.length - 1)
        let maxProfit = 0

        while (L <= R && R < prices.length) {
            if (prices[R] < prices[L]) {
                L = R
                R += 1
                continue
            }

            const currProfit = prices[R] - prices[L]
            maxProfit = Math.max(maxProfit, currProfit)
            R++
        }

        return maxProfit
    }
}
