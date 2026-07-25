---
number: 92
title: Reverse Linked List II
source: https://leetcode.com/problems/reverse-linked-list-ii/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-07-23
difficulty: Medium
solved: true
tags: [Linked List]
conceptIds: []
stepTitles:
  [
    区間reverseの実装で詰まる,
    dummy + left_prev で一発走査,
  ]
---

# 92. Reverse Linked List II

- Difficulty: Medium

## Question

Given the `head` of a singly linked list and two integers `left` and `right` where `left <= right`, reverse the nodes of the list from position `left` to position `right`, and return *the reversed list*.

**Example 1:**

![](https://assets.leetcode.com/uploads/2021/02/19/rev2ex2.jpg)

```
Input: head = [1,2,3,4,5], left = 2, right = 4
Output: [1,4,3,2,5]
```

**Example 2:**

```
Input: head = [5], left = 1, right = 1
Output: [5]
```

**Constraints:**

- The number of nodes in the list is `n`.
- `1 <= n <= 500`
- `-500 <= Node.val <= 500`
- `1 <= left <= right <= n`

**Follow up:** Could you do it in one pass?

## Approach

### Step 1

#### 思考

- left, right 間の linked list を反転させる
- left - 1 の node の next pointer を right に持っていく
- left pointer を right.next に持っていく
- left - right を reverse する

#### 実装

```python
class Solution:  
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:  
        cur = head  
  
        for _ in range(l - 1):  
  
    def reverse(head, l, r):  
        cur = head  
        while l < r:  
            tmp = cur.next  
            cur.next = prev  
            prev = cur  
            cur = tmp  
        return head
```

#### 注意点

- 範囲内の reverse の箇所で詰まる

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$

### Step 2

#### 思考

- left pointer を left - 1 まで持っていく
- left, right の間だけ reverse する
- 連結したらそれぞれ pointer をアップデートする

#### 実装

```python
class Solution:  
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:  
        dummy = ListNode(0, head)  
        left_prev, cur = dummy, head  
  
        for _ in range(left - 1):  
            left_prev, cur = cur, cur.next  
  
        prev = None  
        for _ in range(right - left + 1):  
            tmp = cur.next  
            cur.next = prev  
            prev = cur  
            cur = tmp  
  
        left_prev.next.next = cur  
        left_prev.next = prev  
  
        return dummy.next
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$
