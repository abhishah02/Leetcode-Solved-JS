/* 
Given a valid parentheses string s, return the nesting depth of s. The nesting depth is the maximum number of nested parentheses.

 

Example 1:

Input: s = "(1+(2*3)+((8)/4))+1"

Output: 3

Explanation:

Digit 8 is inside of 3 nested parentheses in the string.

Example 2:

Input: s = "(1)+((2))+(((3)))"

Output: 3

Explanation:

Digit 3 is inside of 3 nested parentheses in the string.

Example 3:

Input: s = "()(())((()()))"

Output: 3

 

Constraints:

1 <= s.length <= 100
s consists of digits 0-9 and characters '+', '-', '*', '/', '(', and ')'.
It is guaranteed that parentheses expression s is a VPS.
*/

/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function (s) {

    const check = s.split("")
    if (!check.includes("(")) {
        return 0
    }

    let stack = []
    let ans = 0
    let ansarr = []
    for (let i = 0; i < s.length; i++) {
        const sp = s[i];
        if (sp == "(") {
            stack.push(sp)
            ans += 1
            ansarr.push(ans)
        } else {
            if (stack.length) {
                let endsp = ""
                if (stack[stack.length - 1] == "(") {
                    endsp = ")"
                }

                if (endsp == sp) {
                    stack.pop()
                    ans -= 1
                    ansarr.push(ans)
                }
            }
        }
    }
    return ansarr.sort((a, b) => b - a)[0]
};