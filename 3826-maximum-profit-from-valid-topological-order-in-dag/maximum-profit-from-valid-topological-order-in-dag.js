/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    
    if (edges.length === 0) {
        const sorted = [...score].sort((a, b) => a - b);
        let total = 0;
        for (let i = 0; i < n; i++) {
            total += sorted[i] * (i + 1);
        }
        return total;
    }


    const prereq = new Int32Array(n);
    for (const [u, v] of edges) {
        prereq[v] |= (1 << u);
    }

    const totalMasks = 1 << n;
    const dp = new Int32Array(totalMasks).fill(-1);
    dp[0] = 0;
    const pos = new Uint8Array(totalMasks);
    for (let mask = 1; mask < totalMasks; mask++) {
        pos[mask] = pos[mask & (mask - 1)] + 1;
    }

    for (let mask = 0; mask < totalMasks; mask++) {
        if (dp[mask] === -1) continue;

        const nextPos = pos[mask] + 1;
        const currentProfit = dp[mask];

        for (let i = 0; i < n; i++) {
            if (((mask & (1 << i)) === 0) && ((mask & prereq[i]) === prereq[i])) {
                const nextMask = mask | (1 << i);
                const newProfit = currentProfit + score[i] * nextPos;
                if (newProfit > dp[nextMask]) {
                    dp[nextMask] = newProfit;
                }
            }
        }
    }

    return dp[totalMasks - 1];
};