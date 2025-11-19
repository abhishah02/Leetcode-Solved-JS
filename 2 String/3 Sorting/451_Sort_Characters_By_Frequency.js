/* 
Given a string s, sort it in decreasing order based on the frequency of the characters. 
The frequency of a character is the number of times it appears in the string.

Return the sorted string. If there are multiple answers, return any of them.

Example 1:

Input: s = "tree"
Output: "eert"
Explanation: 'e' appears twice while 'r' and 't' both appear once.
So 'e' must appear before both 'r' and 't'. Therefore "eetr" is also a valid answer.
Example 2:

Input: s = "cccaaa"
Output: "aaaccc"
Explanation: Both 'c' and 'a' appear three times, so both "cccaaa" and "aaaccc" are valid answers.
Note that "cacaca" is incorrect, as the same characters must be together.
Example 3:

Input: s = "Aabb"
Output: "bbAa"
Explanation: "bbaA" is also a valid answer, but "Aabb" is incorrect.
Note that 'A' and 'a' are treated as two different characters.
 

Constraints:

1 <= s.length <= 5 * 105
s consists of uppercase and lowercase English letters and digits.
*/

/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
    const freqMap = new Map();

    // Count character frequencies
    for (const char of s) {
        freqMap.set(char, (freqMap.get(char) || 0) + 1);
    }

    // Sort by frequency desc, then by character asc
    const sortedChars = Array.from(freqMap.entries()).sort((a, b) => {
        if (b[1] !== a[1]) {
            return b[1] - a[1]; // Frequency descending
        }
        return a[0].localeCompare(b[0]); // Character ascending
    });

    // Build the final string
    let result = '';
    for (const [char, freq] of sortedChars) {
        result += char.repeat(freq);
    }

    return result;
};

console.log("🎮🎮🎮🎮 451_Sort_Characters_By_Frequency.js:45 ~ frequencySort:", frequencySort("tree"))  // eert
console.log("🎮🎮🎮🎮 451_Sort_Characters_By_Frequency.js:45 ~ frequencySort:", frequencySort("cccaaa"))  // aaaccc
console.log("🎮🎮🎮🎮 451_Sort_Characters_By_Frequency.js:45 ~ frequencySort:", frequencySort("Aabb"))  // bbaA