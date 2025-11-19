/* 
Given a string s, return true if s is a good string, or false otherwise.
A string s is good if all the characters that appear in s have the same number of occurrences (i.e., the same frequency).

Example 1:

Input: s = "abacbc"
Output: true
Explanation: The characters that appear in s are 'a', 'b', and 'c'. All characters occur 2 times in s.
Example 2:

Input: s = "aaabb"
Output: false
Explanation: The characters that appear in s are 'a' and 'b'.
'a' occurs 3 times while 'b' occurs 2 times, which is not the same number of times.
 

Constraints:

1 <= s.length <= 1000
s consists of lowercase English letters.
*/

/**
 * @param {string} s
 * @return {boolean}
 */
var areOccurrencesEqual = function (s) {
    let map = new Map();
    for (let char of s) {
        map.set(char, (map.get(char) || 0) + 1);
    }
    let values = Array.from(map.values());
    return values.every(value => value === values[0]);
};

console.log("🎮🎮🎮🎮 1941_Check_if_All_Characters_Have_Equal_Number_of_Occurrences.js:35 ~ areOccurrencesEqual:", areOccurrencesEqual("abacbc"))  // true
console.log("🎮🎮🎮🎮 1941_Check_if_All_Characters_Have_Equal_Number_of_Occurrences.js:35 ~ areOccurrencesEqual:", areOccurrencesEqual("aaabb"))  // false