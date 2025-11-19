/* 
You have n  tiles, where each tile has one letter tiles[i] printed on it.

Return the number of possible non-empty sequences of letters you can make using the letters printed on those tiles.

 

Example 1:

Input: tiles = "AAB"
Output: 8
Explanation: The possible sequences are "A", "B", "AA", "AB", "BA", "AAB", "ABA", "BAA".
Example 2:

Input: tiles = "AAABBC"
Output: 188
Example 3:

Input: tiles = "V"
Output: 1
 

Constraints:

1 <= tiles.length <= 7
tiles consists of uppercase English letters.
*/

/**
 * @param {string} tiles
 * @return {number}
 */
var numTilePossibilities = function (tiles) {
    const result = new Set();
    const used = new Array(tiles.length).fill(false);
    function helper(path) {
        if (path.length > 0) {
            result.add(path);
        }
        for (let i = 0; i < tiles.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            helper(path + tiles[i]);
            used[i] = false;
        }
    }
    helper("");
    return result.size;
};

console.log(numTilePossibilities("AAB")); // 8
console.log(numTilePossibilities("AAABBC")); // 188
console.log(numTilePossibilities("V")); // 1