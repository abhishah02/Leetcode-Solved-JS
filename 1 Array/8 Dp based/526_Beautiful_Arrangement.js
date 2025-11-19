/* 
Suppose you have n integers labeled 1 through n. A permutation of those n integers perm (1-indexed) is considered a beautiful arrangement if for every i (1 <= i <= n), either of the following is true:

perm[i] is divisible by i.
i is divisible by perm[i].
Given an integer n, return the number of the beautiful arrangements that you can construct.

 

Example 1:

Input: n = 2
Output: 2
Explanation: 
The first beautiful arrangement is [1,2]:
    - perm[1] = 1 is divisible by i = 1
    - perm[2] = 2 is divisible by i = 2
The second beautiful arrangement is [2,1]:
    - perm[1] = 2 is divisible by i = 1
    - i = 2 is divisible by perm[2] = 1
Example 2:

Input: n = 1
Output: 1
 

Constraints:

1 <= n <= 15
*/

/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function (n) {
    // Precompute valid positions for each number
    const validPositions = new Array(n + 1);
    for (let num = 1; num <= n; num++) {
        validPositions[num] = [];
        for (let pos = 1; pos <= n; pos++) {
            if (num % pos === 0 || pos % num === 0) {
                validPositions[num].push(pos);
            }
        }
    }

    // Memoization cache: key = (position << 16) | usedMask
    const memo = new Map();

    function backtrack(pos, usedMask) {
        // Base case: all positions filled
        if (pos > n) {
            return 1;
        }

        // Check memoization
        const key = (pos << 16) | usedMask;
        if (memo.has(key)) {
            return memo.get(key);
        }

        let count = 0;

        // Try each unused number
        for (let num = 1; num <= n; num++) {
            const numMask = 1 << (num - 1);

            // Skip if number is already used
            if (usedMask & numMask) continue;

            // Skip if number can't be placed at this position
            if (!validPositions[num].includes(pos)) continue;

            // Place number at current position and recurse
            count += backtrack(pos + 1, usedMask | numMask);
        }

        memo.set(key, count);
        return count;
    }

    return backtrack(1, 0);
};

console.log("🎮🎮🎮🎮 526_Beautiful_Arrangement.js:50 ~ countArrangement:", countArrangement(2))  // 2
console.log("🎮🎮🎮🎮 526_Beautiful_Arrangement.js:50 ~ countArrangement:", countArrangement(1))  // 1
console.log("🎮🎮🎮🎮 526_Beautiful_Arrangement.js:50 ~ countArrangement:", countArrangement(3))  // 3