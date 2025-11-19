/* 
You are given an array points where points[i] = [xi, yi] is the coordinates of the ith point on a 2D plane. Multiple points can have the same coordinates.

You are also given an array queries where queries[j] = [xj, yj, rj] describes a circle centered at (xj, yj) with a radius of rj.

For each query queries[j], compute the number of points inside the jth circle. Points on the border of the circle are considered inside.

Return an array answer, where answer[j] is the answer to the jth query.

 

Example 1:


Input: points = [[1,3],[3,3],[5,3],[2,2]], queries = [[2,3,1],[4,3,1],[1,1,2]]
Output: [3,2,2]
Explanation: The points and circles are shown above.
queries[0] is the green circle, queries[1] is the red circle, and queries[2] is the blue circle.
Example 2:


Input: points = [[1,1],[2,2],[3,3],[4,4],[5,5]], queries = [[1,2,2],[2,2,2],[4,3,2],[4,3,3]]
Output: [2,3,2,4]
Explanation: The points and circles are shown above.
queries[0] is green, queries[1] is red, queries[2] is blue, and queries[3] is purple.
 

Constraints:

1 <= points.length <= 500
points[i].length == 2
0 <= x​​​​​​i, y​​​​​​i <= 500
1 <= queries.length <= 500
queries[j].length == 3
0 <= xj, yj <= 500
1 <= rj <= 500
All coordinates are integers.
 

Follow up: Could you find the answer for each query in better complexity than O(n)?
*/

/**
 * @param {number[][]} points
 * @param {number[][]} queries
 * @return {number[]}
 */
var countPoints = function (points, queries) {
    // Helper: lowerBound finds first index where point.x >= target
    function lowerBound(points, target) {
        let lo = 0, hi = points.length;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (points[mid][0] < target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }

    // Helper: upperBound finds first index where point.x > target
    function upperBound(points, target) {
        let lo = 0, hi = points.length;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (points[mid][0] <= target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }
    // Sort points by x-coordinate
    points.sort((a, b) => a[0] - b[0]);

    const result = [];

    for (const [cx, cy, r] of queries) {
        let count = 0;
        const rSquared = r * r;

        // Binary search left bound: smallest x ≥ cx - r
        let left = lowerBound(points, cx - r);

        // Binary search right bound: largest x ≤ cx + r
        let right = upperBound(points, cx + r);

        // Check points within x-bound
        for (let i = left; i < right; i++) {
            const [x, y] = points[i];
            const dx = x - cx;
            const dy = y - cy;
            if (dx * dx + dy * dy <= rSquared) {
                count++;
            }
        }

        result.push(count);
    }

    return result;
};


// brute force
// const result = [];
// for (const query of queries) {
//     const [x, y, r] = query;
//     let count = 0;
//     for (const point of points) {
//         const [px, py] = point;
//         if ((px - x) ** 2 + (py - y) ** 2 <= r ** 2) {
//             count++;
//         }
//     }
//     result.push(count);
// }
// return result;
console.log(countPoints([[1, 3], [3, 3], [5, 3], [2, 2]], [[2, 3, 1], [4, 3, 1], [1, 1, 2]])); // [3, 2, 2]
console.log(countPoints([[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]], [[1, 2, 2], [2, 2, 2], [4, 3, 2], [4, 3, 3]])); // [2, 3, 2, 4]









