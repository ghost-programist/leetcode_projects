/*You are given two non-empty linked lists representing two non-negative integers.
The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.
You may assume the two numbers do not contain any leading zero, except the number 0 itself.



    Example 1:
Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.


    Example 2:
Input: l1 = [0], l2 = [0]
Output: [0]


    Example 3:
Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
Output: [8,9,9,9,0,0,0,1]


Constraints:
The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.*/


class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}


function createList(array) {
    let dummy = new ListNode();
    let current = dummy;

    for (let value of array) {
        current.next = new ListNode(value);
        current = current.next;
    }

    return dummy.next;
}

function printList(head) {
    let current = head;

    while (current !== null) {
        console.log(current.val);
        current = current.next;
    }
}


var addTwoNumbers = function(l1, l2) {
    let ans = new ListNode()
    let ansHead = ans;
    let carry = 0;

    while(l1 || l2 || carry){
        let sum=(!l1?0:l1.val)+(!l2?0:l2.val)+carry
        carry = Math.floor(sum/10);
        let digit = sum%10;

        let newNode = new ListNode(digit);
        ans.next = newNode;
        ans = ans.next;

        l1=l1 && l1.next;
        l2=l2 && l2.next;
    }
    return ansHead.next;
};

let list1 = createList([9,9,9,9,9,9,9]);
let list2 = createList([9,9,9,9]);

let result = addTwoNumbers(list1, list2);

console.log(result);