/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const freq = new Map();

    for (let i = 0; i < arr.length; i++) {
        const s = arr[i];
        if (freq.has(s)) {
            freq.set(s, freq.get(s) + 1);
        } else {
            freq.set(s, 1);
        }
    }

    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        const s = arr[i];
        if (freq.get(s) === 1) {
            count++;
            if (count === k) {
                return s;
            }
        }
    }

    return "";
};