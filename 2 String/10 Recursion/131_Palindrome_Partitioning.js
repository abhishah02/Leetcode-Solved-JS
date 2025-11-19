/* 
Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.

 

Example 1:

Input: s = "aab"
Output: [["a","a","b"],["aa","b"]]
Example 2:

Input: s = "a"
Output: [["a"]]
 

Constraints:

1 <= s.length <= 16
s contains only lowercase English letters.
*/

/**
 * @param {string} s
 * @return {string[][]}
 */
var partition = function (s) {
    const result = [];
    const partition = [];
    function helper(start) {
        if (start === s.length) {
            result.push([...partition]);
        }
        for (let end = start; end < s.length; end++) {
            if (isPalindrome(s, start, end)) {
                partition.push(s.slice(start, end + 1));
                helper(end + 1);
                partition.pop();
            }
        }
    }
    helper(0);
    return result;
    function isPalindrome(s, start, end) {
        while (start < end) {
            if (s[start] !== s[end]) return false;
            start++;
            end--;
        }
        return true;
    }
};

console.log(partition("aab")); // [["a","a","b"],["aa","b"]]
console.log(partition("a")); // [["a"]]