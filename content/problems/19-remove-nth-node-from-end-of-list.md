---
number: 19
title: Remove Nth Node From End of List
source: https://leetcode.com/problems/remove-nth-node-from-end-of-list/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-07-28
difficulty: Medium
solved: true
tags: [Linked List]
conceptIds: []
stepTitles:
  [
    長さを求めて剰余で位置指定（先頭削除で破綻）,
    剰余をやめて先頭削除を特別扱い,
    dummy node で分岐を排除,
  ]
---

# 19. Remove Nth Node From End of List

- Difficulty: Medium

## Question

Given the `head` of a linked list, remove the `n<sup>th</sup>` node from the end of the list and return its head.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/10/03/remove_ex1.jpg)

```
Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
```

**Example 2:**

```
Input: head = [1], n = 1
Output: []
```

**Example 3:**

```
Input: head = [1,2], n = 1
Output: [1]
```

**Constraints:**

- The number of nodes in the list is `sz`.
- `1 <= sz <= 30`
- `0 <= Node.val <= 100`
- `1 <= n <= sz`

**Follow up:** Could you do this in one pass?

## Approach

### Step 1

#### 思考

- nth ノードを削除する
- linked list の長さを求める
- 無駄な巡回を防ぐために、nth を length で剰余演算を行う
- nth のひとつ前のノードまで移動する（for loop）
- cur.next.next にして、nth を飛ばす（削除する）
- head を返す

#### 実装

```python
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        length = 1
        cur = head

        while cur.next:
            length += 1
            cur = cur.next

        if length == 1:
            return None

        nth = n % length
        cur = head

        for _ in range(length - nth - 1):
            cur = cur.next

        if cur.next.next:
            cur.next = cur.next.next
        else:
            cur.next = None

        return head
```

#### 注意点

- `n % length` により、`n == length` のとき `0` になってしまう
  - 末尾からリストの長さ番目、つまり先頭ノードを正しく指定できなくなる
- 先頭ノードを削除する処理がない
  - 先頭には直前のノードがないため、`return head.next` などの別処理が必要である
- `if cur.next.next` の分岐は不要である
  - `cur.next = cur.next.next` だけで、途中のノードと末尾ノードの両方を削除できる

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$

### Step 2

#### 思考

- 剰余計算を削除し、`n` をそのまま使用
- `if n == length: return head.next` を追加
- 「長さ 1」ではなく「削除対象が先頭」で判定
- `cur.next = cur.next.next` の 1 行に統一

#### 実装

```python
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        if not head:
            return None

        length = 0
        cur = head

        while cur:
            length += 1
            cur = cur.next

        if n == length:
            return head.next

        cur = head
        for _ in range(length - n - 1):
            cur = cur.next

        cur.next = cur.next.next

        return head
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$

### Step 3

#### 思考

- dummy node を利用して実装

#### 実装

```python
class Solution:
    def removeNthFromEnd(
        self,
        head: Optional[ListNode],
        n: int
    ) -> Optional[ListNode]:
        dummy = ListNode(0, head)

        length = 0
        cur = head

        while cur:
            length += 1
            cur = cur.next

        cur = dummy

        for _ in range(length - n):
            cur = cur.next

        cur.next = cur.next.next

        return dummy.next
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$
