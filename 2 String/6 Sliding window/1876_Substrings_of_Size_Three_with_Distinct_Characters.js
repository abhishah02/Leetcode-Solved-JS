/* 
A string is good if there are no repeated characters.

Given a string s​​​​​, return the number of good substrings of length three in s​​​​​​.

Note that if there are multiple occurrences of the same substring, every occurrence should be counted.

A substring is a contiguous sequence of characters in a string.

 

Example 1:

Input: s = "xyzzaz"
Output: 1
Explanation: There are 4 substrings of size 3: "xyz", "yzz", "zza", and "zaz". 
The only good substring of length 3 is "xyz".
Example 2:

Input: s = "aababcabc"
Output: 4
Explanation: There are 7 substrings of size 3: "aab", "aba", "bab", "abc", "bca", "cab", and "abc".
The good substrings are "abc", "bca", "cab", and "abc".
 

Constraints:

1 <= s.length <= 100
s​​​​​​ consists of lowercase English letters.
*/

/**
 * @param {string} s
 * @return {number}
 */
var countGoodSubstrings = function (s) {

    // Sliding window
    let left = 0, right = 2;
    let count = 0;
    while (right < s.length) {
        if (s[left] !== s[left + 1] && s[left + 1] !== s[left + 2] && s[left] !== s[left + 2]) count++;
        left++;
        right++;
    }
    return count;
    // Brute Force
    // let count = 0;
    // for (let i = 0; i < s.length - 2; i++) {
    //     if (s[i] !== s[i + 1] && s[i + 1] !== s[i + 2] && s[i] !== s[i + 2]) count++;
    // }
    // return count;
};

console.log("🎮🎮🎮🎮 1876_Substrings_of_Size_Three_with_Distinct_Characters.js:47 ~ countGoodSubstrings:", countGoodSubstrings("xyzzaz"))  // 1
console.log("🎮🎮🎮🎮 1876_Substrings_of_Size_Three_with_Distinct_Characters.js:47 ~ countGoodSubstrings:", countGoodSubstrings("aababcabc"))  // 4