---
number: 61
title: Rotate List
source: https://leetcode.com/problems/rotate-list/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-07-25
difficulty: Medium
solved: true
tags: [Linked List]
conceptIds: []
stepTitles:
  [
    末尾削除の繰り返しで行き詰まる,
    長さを求めて tail と切断点を更新,
    環にしてから n - k 番目で切断,
  ]
---

# 61. Rotate List

- Difficulty: Medium

## Question

Given the `head` of a linked list, rotate the list to the right by `k` places.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/11/13/rotate1.jpg)

```
Input: head = [1,2,3,4,5], k = 2
Output: [4,5,1,2,3]
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2020/11/13/roate2.jpg)

```
Input: head = [0,1,2], k = 4
Output: [2,0,1]
```

**Constraints:**

- The number of nodes in the list is in the range `[0, 500]`.
- `-100 <= Node.val <= 100`
- `0 <= k <= 2 * 10<sup>9</sup>`

## Approach

### Step 1

#### 思考

- k 回分 linked list をローテーションする
- 末尾のノードを削除する
- 末尾まで pointer を動かし、k 回分削除を繰り返す（dubly linked list ではないため、後ろに戻れない）
- 削除したノードを append する
  - 全ての val を取り出して、並べ替えて linked list を再生成すれば解答できるが、これは本問題の意図ではないと考える

#### 実装

```python
class Solution:  
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:  
        cur, prev = head, None  
        deleted_node = []  
  
        while cur:  
            prev, cur = cur, cur.next  
  
        for _ in range(k):  
            deleted_node.append(prev.val)
```

#### パフォーマンス

- Time complexity : $O(n \cdot k)$
- Space complexity: $O(k)$

### Step 2

#### 思考

- 単純に tail の pointer と末尾から k 番目の pointer を更新していければ良い
- 前処理
  - None の早期リターン
  - tail の特定
  - k 番目の取得（剰余演算）
  - k = 0 の早期リターン
- length - k 番目まで cur を進める
- head, tail を更新する

#### 実装

```python
class Solution:  
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:  
        if not head:  
            return head  
  
        length, tail = 1, head  
        while tail.next:  
            tail = tail.next  
            length += 1  
  
        k = k % length  
        if k == 0:  
            return head  
  
        cur = head  
        for i in range(length - k - 1):  
            cur = cur.next  
        new_head = cur.next  
        cur.next = None  
        tail.next = head  
  
        return new_head
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$

### Step 3

#### 思考

- 末尾を head に繋いで環状にしてから、`n - k` 回進んだノードで切断する
- 切断点の pointer が新しい tail、その next が新しい head になる

#### 実装

```python
class Solution:
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        if not head:
            return head

        cur, n = head, 1
        while cur.next:
            n += 1
            cur = cur.next

        cur.next = head
        k %= n
        for i in range(n - k):
            cur = cur.next

        head = cur.next
        cur.next = None
        return head
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$
