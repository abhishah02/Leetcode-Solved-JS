/* 
You have a set of integers s, which originally contains all the numbers from 1 to n. 
Unfortunately, due to some error, one of the numbers in s got duplicated to another number in the set, 
which results in repetition of one number and loss of another number.
You are given an integer array nums representing the data status of this set after the error.
Find the number that occurs twice and the number that is missing and return them in the form of an array.


Example 1:

Input: nums = [1,2,2,4]
Output: [2,3]
Example 2:

Input: nums = [1,1]
Output: [1,2]
 

Constraints:

2 <= nums.length <= 104
1 <= nums[i] <= 104
*/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function (nums) {
    let freqMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        freqMap.set(nums[i], (freqMap.get(nums[i]) || 0) + 1);
    }
    let result = [];
    for (let [key, value] of freqMap) {
        if (value === 2) {
            result.push(key);
        }
    }
    for (let i = 1; i <= nums.length; i++) {
        if (!freqMap.has(i)) {
            result.push(i);
        }
    }
    return result;
};

console.log("🎮🎮🎮🎮 645_Set_Mismatch.js:47 ~ findErrorNums:", findErrorNums([1, 2, 2, 4]))  // [2, 3]
console.log("🎮🎮🎮🎮 645_Set_Mismatch.js:47 ~ findErrorNums:", findErrorNums([1, 1]))  // [1, 2]