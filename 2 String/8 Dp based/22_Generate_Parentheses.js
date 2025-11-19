/* 
Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

 

Example 1:

Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
Example 2:

Input: n = 1
Output: ["()"]
 

Constraints:

1 <= n <= 8
*/

/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
    let ans = []
    let temp = ""
    let open = 0
    let closed = 0
    backtrack(n, open, closed, temp, ans)
    return ans
};

function backtrack(n, open, closed, temp, ans) {
    if (open == closed && open == n) {
        ans.push(temp)
        return
    }

    if (open < n) {
        backtrack(n, open + 1, closed, temp + "(", ans)
    }

    if (open > closed) {
        backtrack(n, open, closed + 1, temp + ")", ans)
    }
}