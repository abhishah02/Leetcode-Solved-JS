/* 
Given a m x n matrix grid which is sorted in non-increasing order both row-wise and column-wise, return the number of negative numbers in grid.

 

Example 1:

Input: grid = [[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]
Output: 8
Explanation: There are 8 negatives number in the matrix.
Example 2:

Input: grid = [[3,2],[1,0]]
Output: 0
 

Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 100
-100 <= grid[i][j] <= 100
 

Follow up: Could you find an O(n + m) solution?
*/

/**
 * @param {number[][]} grid
 * @return {number}
 */
var countNegatives = function (grid) {
    // Binary search
    let count = 0;
    for (let i = 0; i < grid.length; i++) {
        let left = 0, right = grid[i].length - 1;
        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            if (grid[i][mid] < 0) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        count += grid[i].length - left;
    }
    return count;


    // Brute force
    // let count = 0;
    // for (let i = 0; i < grid.length; i++) {
    //     for (let j = 0; j < grid[i].length; j++) {
    //         if (grid[i][j] < 0) count++;
    //     }
    // }
    // return count;
};

console.log("🎮🎮🎮🎮 1351_Count_Negative_Numbers_in_a_Sorted_Matrix.js:44 ~ countNegatives:", countNegatives([[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]))  // 8