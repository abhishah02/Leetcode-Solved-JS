/* 
Given a string s and an integer k, return the maximum number of vowel letters in any substring of s with length k.

Vowel letters in English are 'a', 'e', 'i', 'o', and 'u'.

 

Example 1:

Input: s = "abciiidef", k = 3
Output: 3
Explanation: The substring "iii" contains 3 vowel letters.
Example 2:

Input: s = "aeiou", k = 2
Output: 2
Explanation: Any substring of length 2 contains 2 vowels.
Example 3:

Input: s = "leetcode", k = 3
Output: 2
Explanation: "lee", "eet" and "ode" contain 2 vowels.
 

Constraints:

1 <= s.length <= 105
s consists of lowercase English letters.
1 <= k <= s.length
*/

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function (s, k) {
    let left = 0, right = 0, count = 0, max = 0;
    while (right < s.length) {
        if (s[right] === 'a' || s[right] === 'e' || s[right] === 'i' || s[right] === 'o' || s[right] === 'u') count++;
        if (right - left + 1 === k) {
            max = Math.max(max, count);
            if (s[left] === 'a' || s[left] === 'e' || s[left] === 'i' || s[left] === 'o' || s[left] === 'u') count--;
            left++;
        }
        right++;
    }
    return max;
};

console.log("🎮🎮🎮🎮 1456_Maximum_Number_of_Vowels_in_a_Substring_of_Given_Length.js:51 ~ maxVowels:", maxVowels("abciiidef", 3))  // 3
console.log("🎮🎮🎮🎮 1456_Maximum_Number_of_Vowels_in_a_Substring_of_Given_Length.js:51 ~ maxVowels:", maxVowels("aeiou", 2))  // 2
console.log("🎮🎮🎮🎮 1456_Maximum_Number_of_Vowels_in_a_Substring_of_Given_Length.js:51 ~ maxVowels:", maxVowels("leetcode", 3))  // 2