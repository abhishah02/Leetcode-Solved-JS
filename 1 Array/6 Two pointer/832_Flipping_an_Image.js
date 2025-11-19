/* 
Given an n x n binary matrix image, flip the image horizontally, then invert it, and return the resulting image.

To flip an image horizontally means that each row of the image is reversed.

For example, flipping [1,1,0] horizontally results in [0,1,1].
To invert an image means that each 0 is replaced by 1, and each 1 is replaced by 0.

For example, inverting [0,1,1] results in [1,0,0].
 

Example 1:

Input: image = [[1,1,0],[1,0,1],[0,0,0]]
Output: [[1,0,0],[0,1,0],[1,1,1]]
Explanation: First reverse each row: [[0,1,1],[1,0,1],[0,0,0]].
Then, invert the image: [[1,0,0],[0,1,0],[1,1,1]]
Example 2:

Input: image = [[1,1,0,0],[1,0,0,1],[0,1,1,1],[1,0,1,0]]
Output: [[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]
Explanation: First reverse each row: [[0,0,1,1],[1,0,0,1],[1,1,1,0],[0,1,0,1]].
Then invert the image: [[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]
 

Constraints:

n == image.length
n == image[i].length
1 <= n <= 20
images[i][j] is either 0 or 1.
*/

/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function (image) {
    // Two Pointer
    for (let row of image) {
        let left = 0, right = row.length - 1;

        while (left <= right) {
            // Swap and invert in one step
            // If left == right, just invert once
            if (left === right) {
                row[left] ^= 1;
            } else {
                // XOR with 1 inverts the bit
                // Swap and invert at the same time
                let temp = row[left] ^ 1;
                row[left] = row[right] ^ 1;
                row[right] = temp;
            }
            left++;
            right--;
        }
    }
    return image;


    // Brute Force
    // for (let i = 0; i < image.length; i++) {
    //     image[i].reverse();
    //     for (let j = 0; j < image[i].length; j++) {
    //         image[i][j] = image[i][j] === 0 ? 1 : 0;
    //     }
    // }
    // return image;
};

console.log("🎮🎮🎮🎮 832_Flipping_an_Image.js:45 ~ flipAndInvertImage:", flipAndInvertImage([[1, 1, 0], [1, 0, 1], [0, 0, 0]]))  // [[1,0,0],[0,1,0],[1,1,1]]
console.log("🎮🎮🎮🎮 832_Flipping_an_Image.js:45 ~ flipAndInvertImage:", flipAndInvertImage([[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0]]))  // [[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]