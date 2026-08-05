---
number: 104
title: Maximum Depth of Binary Tree
source: https://leetcode.com/problems/maximum-depth-of-binary-tree/description/?envType=study-plan-v2&envId=top-interview-150
created: 2026-08-05
difficulty: Easy
solved: true
tags: [Tree, DFS]
conceptIds: []
stepTitles:
  [
    再帰の戻り値を受け取らない実装,
    再帰の戻り値から最大値を取る,
    自身のメソッドだけで再帰,
    nonlocal で最大値を保持,
  ]
---

# 104. Maximum Depth of Binary Tree

- Difficulty: Easy

## Question

Given the `root` of a binary tree, return _its maximum depth_.

A binary tree's **maximum depth** is the number of nodes along the longest path from the root node down to the farthest leaf node.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/11/26/tmp-tree.jpg)

```
Input: root = [3,9,20,null,null,15,7]
Output: 3
```

**Example 2:**

```
Input: root = [1,null,2]
Output: 2
```

**Constraints:**

- The number of nodes in the tree is in the range `[0, 10^4]`.
- `-100 <= Node.val <= 100`

## Approach

### Step 1

#### 思考

- counter の変数を用意して、max_depth を更新していく

#### 実装

```python
class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        max_depth = 0

        return self.get_depth(root, max_depth)

    def get_depth(self, node, depth):
        if not node:
            return depth
        depth += 1
        max_depth = max(max_depth, depth)

        self.get_depth(node.left, max_depth)
        self.get_depth(node.right, max_depth)
        return max_depth
```

#### 注意点

- max_depth は問題なく計算できているが、再帰処理の結果を受け取っていないため、結果的に 1 が返却される

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h), \quad h = \text{height of the tree}$

### Step 2

#### 思考

- 計算した max_depth を受け取り、最大値を取得できるようにした

#### 実装

```python
class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        max_depth = 0

        return self.get_depth(root, max_depth)

    def get_depth(self, node, depth):
        if not node:
            return depth
        depth += 1

        left_depth = self.get_depth(node.left, depth)
        right_depth = self.get_depth(node.right, depth)
        return max(left_depth, right_depth)
```

#### 注意点

- 別のメソッドを作成せず、自身のメソッドだけを利用して解決可能

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h), \quad h = \text{height of the tree}$

### Step 3

#### 思考

- 自身のメソッドを利用して、再帰的に解決

#### 実装

```python
class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h), \quad h = \text{height of the tree}$

### Step 4

#### 思考

- nonlocal で max_depth を外部変数として更新しながら、最大値を求めるパターン

#### 実装

```python
def max_depth_3(self, root: Optional[TreeNode]) -> int:
    max_depth = 0

    def dfs(node, cur_val):
        nonlocal max_depth
        if not node:
            return

        cur_val += 1
        max_depth = max(max_depth, cur_val)

        dfs(node.left, cur_val)
        dfs(node.right, cur_val)

    dfs(root, max_depth)

    return max_depth
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(h), \quad h = \text{height of the tree}$
