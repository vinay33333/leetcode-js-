/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function(items, budget) {
    const n = items.length;
    const freq = new Int32Array(n + 1);
    let minPrice = Infinity;

    for (let i = 0; i < n; i++) {
        freq[items[i][0]]++;
        if (items[i][1] < minPrice) {
            minPrice = items[i][1];
        }
    }

    const multCount = new Int32Array(n + 1);
    for (let v = 1; v <= n; v++) {
        if (freq[v] === 0) continue;
        let total = 0;
        for (let m = v; m <= n; m += v) {
            total += freq[m];
        }
        multCount[v] = total;
    }

    const sorted = items
        .map(([factor, price]) => ({
            price,
            cap: multCount[factor] - 1
        }))
        .sort((a, b) => a.price - b.price);

    let rem = budget;
    let totalItems = 0;
    let maxAns = Math.floor(budget / minPrice);

    for (let i = 0; i < n; i++) {
        const { price, cap } = sorted[i];
        if (cap <= 0) continue;
        if (price >= 2 * minPrice) break;

        const canBuy = Math.min(cap, Math.floor(rem / price));
        totalItems += canBuy * 2;
        rem -= canBuy * price;

        maxAns = Math.max(maxAns, totalItems + Math.floor(rem / minPrice));

        if (canBuy < cap) break;
    }

    return maxAns;
};