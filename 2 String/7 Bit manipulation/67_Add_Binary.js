/* 
Given two binary strings a and b, return their sum as a binary string.

Example 1:

Input: a = "11", b = "1"
Output: "100"
Example 2:

Input: a = "1010", b = "1011"
Output: "10101"
 

Constraints:

1 <= a.length, b.length <= 104
a and b consist only of '0' or '1' characters.
Each string does not contain leading zeros except for the zero itself.
*/

/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
    let result = "";
    let carry = 0;
    let i = a.length - 1;
    let j = b.length - 1;
    while (i >= 0 || j >= 0 || carry > 0) {
        let sum = carry;
        if (i >= 0) sum += parseInt(a[i]);
        if (j >= 0) sum += parseInt(b[j]);
        result = (sum % 2) + result;
        carry = Math.floor(sum / 2);
        i--;
        j--;
    }
    return result;
};

console.log("🎮🎮🎮🎮 67_Add_Binary.js:47 ~ addBinary:", addBinary("11", "1"))  // "100"
console.log("🎮🎮🎮🎮 67_Add_Binary.js:47 ~ addBinary:", addBinary("1010", "1011"))  // "10101"
console.log("🎮🎮🎮🎮 67_Add_Binary.js:47 ~ addBinary:", addBinary("1111", "1111"))  // "11110"