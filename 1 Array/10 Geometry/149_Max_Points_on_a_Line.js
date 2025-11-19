/* 
Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane, return the maximum number of points that lie on the same straight line.

 

Example 1:


Input: points = [[1,1],[2,2],[3,3]]
Output: 3
Example 2:


Input: points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]
Output: 4
 

Constraints:

1 <= points.length <= 300
points[i].length == 2
-104 <= xi, yi <= 104
All the points are unique.
*/

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function (points) {
    const n = points.length;
    if (n <= 2) return n;
    let max = 0;
    for (let i = 0; i < n; i++) {
        const [x1, y1] = points[i];
        for (let j = i + 1; j < n; j++) {
            const [x2, y2] = points[j];
            let count = 2;
            for (let k = j + 1; k < n; k++) {
                const [x3, y3] = points[k];
                if ((y2 - y1) * (x3 - x2) === (y3 - y2) * (x2 - x1)) {
                    count++;
                }
            }
            max = Math.max(max, count);
        }
    }
    return max;
};

console.log(maxPoints([[1, 1], [2, 2], [3, 3]])); // 3
console.log(maxPoints([[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]])); // 4