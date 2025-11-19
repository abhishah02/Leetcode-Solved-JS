/*
Given a string s, reverse the order of characters in each word within a sentence while still preserving whitespace and initial word order.

Example 1:

Input: s = "Let's take LeetCode contest"
Output: "s'teL ekat edoCteeL tsetnoc"
Example 2:

Input: s = "Mr Ding"
Output: "rM gniD"
 

Constraints:

1 <= s.length <= 5 * 104
s contains printable ASCII characters.
s does not contain any leading or trailing spaces.
There is at least one word in s.
All the words in s are separated by a single space.
*/

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
    // Two pointer
    function reverse(arr, left, right) {
        while (left < right) {
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left++;
            right--;
        }
    }
    let arr = s.split("");
    let left = 0, right = 0;
    while (right < arr.length) {
        if (arr[right] === " ") {
            reverse(arr, left, right - 1);
            left = right + 1;
        }
        right++;
    }
    reverse(arr, left, right - 1);
    return arr.join("");

    // Brute Force
    // let words = s.split(" ");
    // for (let i = 0; i < words.length; i++) {
    //     words[i] = words[i].split("").reverse().join("");
    // }
    // return words.join(" ");
};

console.log("🎮🎮🎮🎮 557_Reverse_Words_in_a_String_III.js:35 ~ reverseWords:", reverseWords("Let's take LeetCode contest"))  // "s'teL ekat edoCteeL tsetnoc"
console.log("🎮🎮🎮🎮 557_Reverse_Words_in_a_String_III.js:35 ~ reverseWords:", reverseWords("Mr Ding"))  // "rM gniD"