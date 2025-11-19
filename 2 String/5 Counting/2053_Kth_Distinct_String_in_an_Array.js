/* 
A distinct string is a string that is present only once in an array.
Given an array of strings arr, and an integer k, return the kth distinct string present in arr. 
If there are fewer than k distinct strings, return an empty string "".

Note **that the strings are considered in the order in which they appear in the array.

Example 1:

Input: arr = ["d","b","c","b","c","a"], k = 2
Output: "a"
Explanation:
The only distinct strings in arr are "d" and "a".
"d" appears 1st, so it is the 1st distinct string.
"a" appears 2nd, so it is the 2nd distinct string.
Since k == 2, "a" is returned. 
Example 2:

Input: arr = ["aaa","aa","a"], k = 1
Output: "aaa"
Explanation:
All strings in arr are distinct, so the 1st string "aaa" is returned.
Example 3:

Input: arr = ["a","b","a"], k = 3
Output: ""
Explanation:
The only distinct string is "b". Since there are fewer than 3 distinct strings, we return an empty string "".
 

Constraints:

1 <= k <= arr.length <= 1000
1 <= arr[i].length <= 5
arr[i] consists of lowercase English letters.
*/

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    let map = new Map();
    for (let str of arr) {
        map.set(str, (map.get(str) || 0) + 1);
    }
    let distinct = [];
    for (let [str, count] of map) {
        if (count === 1) distinct.push(str);
    }
    return distinct[k - 1] || "";
};

console.log("🎮🎮🎮🎮 2053_Kth_Distinct_String_in_an_Array.js:55 ~ kthDistinct:", kthDistinct(["d", "b", "c", "b", "c", "a"], 2))  // "a"
console.log("🎮🎮🎮🎮 2053_Kth_Distinct_String_in_an_Array.js:55 ~ kthDistinct:", kthDistinct(["aaa", "aa", "a"], 1))  // "aaa"
console.log("🎮🎮🎮🎮 2053_Kth_Distinct_String_in_an_Array.js:55 ~ kthDistinct:", kthDistinct(["a", "b", "a"], 3))  // ""