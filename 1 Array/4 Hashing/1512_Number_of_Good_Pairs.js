/* 
Given an array of integers nums, return the number of good pairs.
A pair (i, j) is called good if nums[i] == nums[j] and i < j.

Example 1:

Input: nums = [1,2,3,1,1,3]
Output: 4
Explanation: There are 4 good pairs (0,3), (0,4), (3,4), (2,5) 0-indexed.
Example 2:

Input: nums = [1,1,1,1]
Output: 6
Explanation: Each pair in the array are good.
Example 3:

Input: nums = [1,2,3]
Output: 0
 

Constraints:

1 <= nums.length <= 100
1 <= nums[i] <= 100
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
    // Hash Map
    let freqMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        freqMap.set(nums[i], (freqMap.get(nums[i]) || 0) + 1);
    }
    let count = 0;
    for (let [key, value] of freqMap) {
        if (value > 1) {
            count += value * (value - 1) / 2;
        }
    }
    return count;

    // Brute Force
    //     let count = 0;
    //     for (let i = 0; i < nums.length; i++) {
    //         for (let j = i + 1; j < nums.length; j++) {
    //             if (nums[i] === nums[j]) {
    //                 count++;
    //             }
    //         }
    //     }
    //     return count;
};

console.log("🎮🎮🎮🎮 1512_Number_of_Good_Pairs.js:43 ~ numIdenticalPairs:", numIdenticalPairs([1, 2, 3, 1, 1, 3]))  // 4
console.log("🎮🎮🎮🎮 1512_Number_of_Good_Pairs.js:43 ~ numIdenticalPairs:", numIdenticalPairs([1, 1, 1, 1]))  // 6
console.log("🎮🎮🎮🎮 1512_Number_of_Good_Pairs.js:43 ~ numIdenticalPairs:", numIdenticalPairs([1, 2, 3]))  // 0