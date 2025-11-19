/* 
Given the head of a linked list, we repeatedly delete consecutive sequences of nodes that sum to 0 until there are no such sequences.

After doing so, return the head of the final linked list.  You may return any such answer.

 

(Note that in the examples below, all sequences are serializations of ListNode objects.)

Example 1:

Input: head = [1,2,-3,3,1]
Output: [3,1]
Note: The answer [1,2,1] would also be accepted.
Example 2:

Input: head = [1,2,3,-3,4]
Output: [1,2,4]
Example 3:

Input: head = [1,2,3,-3,-2]
Output: [1]
 

Constraints:

The given linked list will contain between 1 and 1000 nodes.
Each node in the linked list has -1000 <= node.val <= 1000.
*/

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */

function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val);
    this.next = (next === undefined ? null : next);
}
var removeZeroSumSublists = function (head) {
    let dummy = new ListNode(0);
    dummy.next = head;

    let prefixSum = 0;
    let sumMap = new Map();
    sumMap.set(0, dummy);

    // First pass: build the map from prefix sum to node
    let current = dummy;
    while (current) {
        prefixSum += current.val;
        sumMap.set(prefixSum, current);
        current = current.next;
    }

    // Second pass: use the map to skip zero-sum sequences
    prefixSum = 0;
    current = dummy;
    while (current) {
        prefixSum += current.val;
        current.next = sumMap.get(prefixSum).next;
        current = current.next;
    }

    return dummy.next;
};