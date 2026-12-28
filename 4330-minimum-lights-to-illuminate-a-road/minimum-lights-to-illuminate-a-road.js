/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Int32Array(n + 1);

    // Mark coverage intervals in O(1) each
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);
            diff[left]++;
            diff[right + 1]--;
        }
    }

    let cnt = 0;
    let covered = 0;
    let i = 0;

    while (i < n) {
        covered += diff[i];
        if (covered > 0) {
            i++;
        } else {
            // Place a bulb at i + 1 to cover [i, i + 1, i + 2]
            cnt++;
            // Advance running sum across the skipped indices i+1 and i+2
            if (i + 1 < n) covered += diff[i + 1];
            if (i + 2 < n) covered += diff[i + 2];
            i += 3;
        }
    }

    return cnt;
};