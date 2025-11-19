/*
You are given a 0-indexed binary string floor, which represents the colors of tiles on a floor:

floor[i] = '0' denotes that the ith tile of the floor is colored black.
On the other hand, floor[i] = '1' denotes that the ith tile of the floor is colored white.
You are also given numCarpets and carpetLen. You have numCarpets black carpets, each of length carpetLen tiles. Cover the tiles with the given carpets such that the number of white tiles still visible is minimum. Carpets may overlap one another.

Return the minimum number of white tiles still visible.

Example 1:


Input: floor = "10110101", numCarpets = 2, carpetLen = 2
Output: 2
Explanation: 
The figure above shows one way of covering the tiles with the carpets such that only 2 white tiles are visible.
No other way of covering the tiles with the carpets can leave less than 2 white tiles visible.
Example 2:


Input: floor = "11111", numCarpets = 2, carpetLen = 3
Output: 0
Explanation: 
The figure above shows one way of covering the tiles with the carpets such that no white tiles are visible.
Note that the carpets are able to overlap one another.
 

Constraints:

1 <= carpetLen <= floor.length <= 1000
floor[i] is either '0' or '1'.
1 <= numCarpets <= 1000
*/

/**
 * @param {string} floor
 * @param {number} numCarpets
 * @param {number} carpetLen
 * @return {number}
 */
var minimumWhiteTiles = function (floor, numCarpets, carpetLen) {
    // chatgpt
    // const n = floor.length;
    // const dp = Array.from({ length: n + 1 }, () => Array(numCarpets + 1).fill(0));

    // for (let i = n - 1; i >= 0; i--) {
    //     for (let k = 0; k <= numCarpets; k++) {

    //         // Skip this tile
    //         let skip = dp[i + 1][k] + (floor[i] === '1' ? 1 : 0);

    //         // Use carpet (if any left)
    //         let cover = Infinity;
    //         if (k > 0) {
    //             cover = dp[Math.min(n, i + carpetLen)][k - 1];
    //         }

    //         dp[i][k] = Math.min(skip, cover);
    //     }
    // }

    // return dp[0][numCarpets];

    const n = floor.length;

    // dp[i][j] = minimum white tiles visible from position i onwards using at most j carpets
    const dp = Array(n + 1).fill(null).map(() => Array(numCarpets + 1).fill(0));

    // Base case: count remaining white tiles when no carpets available
    for (let i = n - 1; i >= 0; i--) {
        dp[i][0] = dp[i + 1][0] + (floor[i] === '1' ? 1 : 0);
    }

    // Fill DP table
    for (let i = n - 1; i >= 0; i--) {
        for (let j = 1; j <= numCarpets; j++) {
            // Option 1: Don't place carpet at position i
            dp[i][j] = dp[i + 1][j] + (floor[i] === '1' ? 1 : 0);

            // Option 2: Place carpet starting at position i
            const nextPos = Math.min(i + carpetLen, n);
            dp[i][j] = Math.min(dp[i][j], dp[nextPos][j - 1]);
        }
    }

    return dp[0][numCarpets];
};

console.log("🎮🎮🎮🎮 2209_Minimum_White_Tiles_After_Covering_With_Carpets.js:59 ~ minimumWhiteTiles:", minimumWhiteTiles("10110101", 2, 2))  // 2
console.log("🎮🎮🎮🎮 2209_Minimum_White_Tiles_After_Covering_With_Carpets.js:59 ~ minimumWhiteTiles:", minimumWhiteTiles("11111", 2, 3))  // 0