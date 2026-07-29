---
number: 86
title: Partition List
source: https://leetcode.com/problems/partition-list/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-07-29
difficulty: Medium
solved: true
tags: [Linked List]
conceptIds: []
stepTitles:
  [
    値を配列に退避して再生成,
    2 本の linked list に振り分けて連結,
    命名を整える,
  ]
---

# 86. Partition List

- Difficulty: Medium

## Question

Given the `head` of a linked list and a value `x`, partition it such that all nodes **less than** `x` come before nodes **greater than or equal** to `x`.

You should **preserve** the original relative order of the nodes in each of the two partitions.

**Example 1:**

![](https://assets.leetcode.com/uploads/2021/01/04/partition.jpg)

```
Input: head = [1,4,3,2,5,2], x = 3
Output: [1,2,2,4,3,5]
```

**Example 2:**

```
Input: head = [2,1], x = 2
Output: [1,2]
```

**Constraints:**

- The number of nodes in the list is in the range `[0, 200]`.
- `-100 <= Node.val <= 100`
- `-200 <= x <= 200`

## Approach

### Step 1

#### 思考

- 順序を保ちつつ、x 以上のを後ろにまとめる
- 要素を全てリストとして書き出す
- x 以上の値か、それ以下の値として分ける
- リストを merge する
- リストの値を参考に、linked list を再生成する

#### 実装

```python
class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        greater_x_list = []
        less_x_list = []
        cur = head

        while cur:
            if cur.val >= x:
                greater_x_list.append(cur.val)
            else:
                less_x_list.append(cur.val)
            cur = cur.next

        merged_list = less_x_list + greater_x_list
        dummy = ListNode()
        cur = dummy

        for val in merged_list:
            node = ListNode(val)
            cur.next = node
            cur = cur.next

        return dummy.next
```

#### 注意点

- 管理用のリストを作り直すので、メモリ効率が悪い
- $O(1)$ で解決できる

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(n)$

### Step 2

#### 思考

- left, right ポインターを作成
- x より大きい場合 right に追加、小さい場合 left に追加
- 最後に 2 つの linked list を繋ぐ
- left.next を right_dummy.next に追加
- right.next を None にする
- まとめ
  - 2 つの linked list を作成する
  - x に応じて、ノードを振り分ける
  - 最後に 2 つを結合する

#### 実装

```python
class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        left, right = ListNode(), ListNode()
        ltail, rtail = left, right

        while head:
            if head.val < x:
                ltail.next = head
                ltail = ltail.next
            else:
                rtail.next = head
                rtail = rtail.next
            head = head.next

        ltail.next = right.next
        rtail.next = None
        return left.next
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$

### Step 3

#### 思考

- 命名を整える

#### 実装

```python
class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        left_dummy, right_dummy = ListNode(), ListNode()
        left_tail, right_tail = left_dummy, right_dummy

        while head:
            if head.val < x:
                left_tail.next = head
                left_tail = left_tail.next
            else:
                right_tail.next = head
                right_tail = right_tail.next
            head = head.next

        left_tail.next = right_dummy.next # connected with real right node
        right_tail.next = None # end linked list

        return left_dummy.next
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(1)$
