---
number: 112
title: Path Sum
source: https://leetcode.com/problems/path-sum/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-08-12
difficulty: Easy
solved: true
tags: [Tree]
conceptIds: []
stepTitles:
  [
    全パスの合計をリストに集めて判定（余分な合計も記録）,
    leaf でのみ比較するように修正,
    残りの目標値を渡して cur_sum を持ち回らない,
  ]
---

# 112. Path Sum

- Difficulty: Easy

## Question

Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a **root-to-leaf** path such that adding up all the values along the path equals `targetSum`.

A **leaf** is a node with no children.

**Example 1:**

![](https://assets.leetcode.com/uploads/2021/01/18/pathsum1.jpg)

```
Input: root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
Output: true
Explanation: The root-to-leaf path with the target sum is shown.
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2021/01/18/pathsum2.jpg)

```
Input: root = [1,2,3], targetSum = 5
Output: false
Explanation: There are two root-to-leaf paths in the tree:
(1 --> 2): The sum is 3.
(1 --> 3): The sum is 4.
There is no root-to-leaf path with sum = 5.
```

**Example 3:**

```
Input: root = [], targetSum = 0
Output: false
Explanation: Since the tree is empty, there are no root-to-leaf paths.
```

**Constraints:**

- The number of nodes in the tree is in the range `[0, 5000]`.
- `-1000 <= Node.val <= 1000`
- `-1000 <= targetSum <= 1000`

## Approach

### Step 1

#### 思考

- 全ての root-to-leaf パスの合計を dfs で求めて、リストに格納する
- targetSum がリストに含まれているかで判定する

#### 実装

```python
class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False

        sum_list = []

        def dfs(node, cur_sum):
            if not node:
                sum_list.append(cur_sum)
                return

            cur_sum += node.val
            dfs(node.left, cur_sum)
            dfs(node.right, cur_sum)

        dfs(root, 0)

        if targetSum in sum_list:
            return True
        return False
```

#### 注意点

- leaf 以外の子（None）に到達するたびに cur_sum を append してしまっている
  - 1, 2 の場合、正しい path sum は 3 のはずだが、1, 2, 3 のような余分な値も対象になり誤検知になる

#### パフォーマンス

- Time complexity : $O()$
- Space complexity: $O()$

### Step 2

#### 思考

- left と right の両方が None（leaf）の時にだけ比較処理を行うように変更する

#### 実装

```python
class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False

        def dfs(node, cur_sum):
            cur_sum += node.val

            if not node.left and not node.right:
                return targetSum == cur_sum

            if node.left and dfs(node.left, cur_sum):
                return True

            if node.right and dfs(node.right, cur_sum):
                return True

            return False

        return dfs(root, 0)
```

#### 注意点

- cur_sum の余分なメモリを保持している
- メモリを効率化して対応する

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h)$

### Step 3

#### 思考

- cur_sum の代わりに残りの値を計算して判定する方法
- メモリ効率が良い

#### 実装

```python
class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False

        if not root.left and not root.right:
            return targetSum == root.val

        remaining = targetSum - root.val

        return (
                self.has_path_sum_v2(root.left, remaining)
                or self.has_path_sum_v2(root.right, remaining)
        )
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h)$
