/* 
Given the string s, return the size of the longest substring containing each vowel an even number of times. That is, 'a', 'e', 'i', 'o', and 'u' must appear an even number of times.

 

Example 1:

Input: s = "eleetminicoworoep"
Output: 13
Explanation: The longest substring is "leetminicowor" which contains two each of the vowels: e, i and o and zero of the vowels: a and u.
Example 2:

Input: s = "leetcodeisgreat"
Output: 5
Explanation: The longest substring is "leetc" which contains two e's.
Example 3:

Input: s = "bcbcbc"
Output: 6
Explanation: In this case, the given string "bcbcbc" is the longest because all vowels: a, e, i, o and u appear zero times.
 

Constraints:

1 <= s.length <= 5 x 10^5
s contains only lowercase English letters.
*/

/**
 * @param {string} s
 * @return {number}
 */
var findTheLongestSubstring = function (s) {
    const vowelToBit = { a: 0, e: 1, i: 2, o: 3, u: 4 };
    const seen = new Map();
    seen.set(0, -1); // Initial state: all vowels count as even at index -1.

    let maxLen = 0;
    let mask = 0;

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (char in vowelToBit) {
            mask ^= (1 << vowelToBit[char]); // Flip the bit for this vowel.
        }

        if (seen.has(mask)) {
            maxLen = Math.max(maxLen, i - seen.get(mask));
        } else {
            seen.set(mask, i); // Record the first occurrence of this mask.
        }
    }

    return maxLen;
};

console.log("🎮🎮🎮🎮 1371_Find_the_Longest_Substring_Containing_Vowels_in_Even_Counts.js:43 ~ findTheLongestSubstring:", findTheLongestSubstring("eleetminicoworoep"))  // 13
console.log("🎮🎮🎮🎮 1371_Find_the_Longest_Substring_Containing_Vowels_in_Even_Counts.js:43 ~ findTheLongestSubstring:", findTheLongestSubstring("leetcodeisgreat"))  // 5
console.log("🎮🎮🎮🎮 1371_Find_the_Longest_Substring_Containing_Vowels_in_Even_Counts.js:43 ~ findTheLongestSubstring:", findTheLongestSubstring("bcbcbc"))  // 6