/* 
Given an array arr of integers, check if there exist two indices i and j such that :

i != j
0 <= i, j < arr.length
arr[i] == 2 * arr[j]
 

Example 1:

Input: arr = [10,2,5,3]
Output: true
Explanation: For i = 0 and j = 2, arr[i] == 10 == 2 * 5 == 2 * arr[j]
Example 2:

Input: arr = [3,1,7,11]
Output: false
Explanation: There is no i and j that satisfy the conditions.
 

Constraints:

2 <= arr.length <= 500
-103 <= arr[i] <= 103

*/

/**
 * @param {number[]} arr
 * @return {boolean}
 */
var checkIfExist = function (arr) {
    let set = new Set();
    for (let i = 0; i < arr.length; i++) {
        if (set.has(arr[i] * 2) || set.has(arr[i] / 2)) return true;
        set.add(arr[i]);
    }
    return false;
}
console.log("🎮🎮🎮🎮 1346_Check_If_N_and_Its_Double_Exist.js:45 ~ checkIfExist:", checkIfExist([10, 2, 5, 3]))  // true
console.log("🎮🎮🎮🎮 1346_Check_If_N_and_Its_Double_Exist.js:45 ~ checkIfExist:", checkIfExist([3, 1, 7, 11]))  // false