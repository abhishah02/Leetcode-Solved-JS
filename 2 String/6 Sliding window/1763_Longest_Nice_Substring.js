/*
A string s is nice if, for every letter of the alphabet that s contains, it appears both in uppercase and lowercase. For example, "abABB" is nice because 'A' and 'a' appear, and 'B' and 'b' appear. However, "abA" is not because 'b' appears, but 'B' does not.

Given a string s, return the longest substring of s that is nice. If there are multiple, return the substring of the earliest occurrence. If there are none, return an empty string.

 

Example 1:

Input: s = "YazaAay"
Output: "aAa"
Explanation: "aAa" is a nice string because 'A/a' is the only letter of the alphabet in s, and both 'A' and 'a' appear.
"aAa" is the longest nice substring.
Example 2:

Input: s = "Bb"
Output: "Bb"
Explanation: "Bb" is a nice string because both 'B' and 'b' appear. The whole string is a substring.
Example 3:

Input: s = "c"
Output: ""
Explanation: There are no nice substrings.
 

Constraints:

1 <= s.length <= 100
s consists of uppercase and lowercase English letters.
*/

/**
 * @param {string} s
 * @return {string}
 */
var longestNiceSubstring = function (s) {
    if (s.length < 2) return "";

    const charSet = new Set(s);

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (charSet.has(char.toLowerCase()) && charSet.has(char.toUpperCase())) {
            continue;
        }

        // Split and solve both halves
        const left = longestNiceSubstring(s.substring(0, i));
        const right = longestNiceSubstring(s.substring(i + 1));

        // Return the longer substring (or the earlier one if equal)
        return left.length >= right.length ? left : right;
    }

    // If no break found, whole string is nice
    return s;
};

console.log("🎮🎮🎮🎮 1763_Longest_Nice_Substring.js:47 ~ longestNiceSubstring:", longestNiceSubstring("YazaAay"))  // "aAa"
console.log("🎮🎮🎮🎮 1763_Longest_Nice_Substring.js:47 ~ longestNiceSubstring:", longestNiceSubstring("Bb"))  // "Bb"
console.log("🎮🎮🎮🎮 1763_Longest_Nice_Substring.js:47 ~ longestNiceSubstring:", longestNiceSubstring("c"))  // ""