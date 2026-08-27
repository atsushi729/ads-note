---
number: 199
title: Binary Tree Right Side View
source: https://leetcode.com/problems/binary-tree-right-side-view/description/
created: 2026-05-10
difficulty: Medium
solved: true
tags: [Tree, BFS]
conceptIds: [bfs]
stepTitles:
  [
    レベル配列の末尾を取る,
    右端ノードを先に pop する案,
    ループ内で末尾だけ result に追加,
  ]
---

# 199. Binary Tree Right Side View

- Difficulty: Medium

## Question

Given the `root` of a binary tree, imagine yourself standing on the **right side** of it, return _the values of the nodes you can see ordered from top to bottom_.

**Example 1:**

**Input:** root = `[1,2,3,null,5,null,4]`
**Output:** `[1,3,4]`

![](https://assets.leetcode.com/uploads/2024/11/24/tmpd5jn43fs-1.png)

**Example 2:**

**Input:** root = `[1,2,3,4,null,null,null,5]`
**Output:** `[1,3,4,5]`

![](https://assets.leetcode.com/uploads/2024/11/24/tmpkpe40xeh-1.png)

**Example 3:**

**Input:** root = `[1,null,3]`
**Output:** `[1,3]`

**Example 4:**

**Input:** root = `[]`
**Output:** `[]`

**Constraints:**

- The number of nodes in the tree is in the range `[0, 100]`.
- `-100 <= Node.val <= 100`

## Approach

### Step 1

#### 思考

- BFS で各レベルの要素の値を取得する
- 各レベルの最後の値だけを result に格納する
- queue がなくなるまで繰り返す
- この解法には無駄がある
  - レベルごとに `level` 配列を作って全ノードの値を持っている
  - 本当に欲しいのは末尾の 1 個だけ

#### 実装

```python
class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        if not root:
            return []

        queue = deque([root])
        result = []

        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            if level:
                result.append(level[-1])
        return result
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(w + h)$
  - $w = \text{the number of nodes in each level}$
  - $h = \text{height of tree}$

### Step 2

#### 思考

- Step 1 の改善案を検討
  - 先に右端ノードを `pop()` で取り出して result に入れる（deque の `pop()` は右端の要素を $O(1)$ で取得できる）
  - その後で残りのレベルのノードを処理する
- ただし `pop()` した右端ノードの子を先に `append` すると、同じ while ループ内で処理中の queue の長さが変わってしまう
  - `level_size` を先に確定させてからループする必要がある

#### 実装

```python
class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        if not root:
            return []

        queue = deque([root])
        result = []

        while queue:
            level_size = len(queue)

            # このレベルの右端ノードを取得
            right_node = queue.pop()
            result.append(right_node.val)

            # 右端ノードの子を次のレベルに追加
            if right_node.left:
                queue.append(right_node.left)
            if right_node.right:
                queue.append(right_node.right)

            # 残りの同一レベルのノードを処理
            for _ in range(level_size - 1):
                node = queue.popleft()

                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)

        return result
```

#### 注意点

- 右端ノードの子を先に `append` してしまうと queue の中身が途中で変化し、末尾から取り出す位置がずれてテストに失敗した
- `level_size` を最初に固定しておくことで、次レベルのノードを混ぜても当該レベルだけを回せる

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(w + h)$

### Step 3

#### 思考

- 素直に「ループ内でそのレベルの最後の要素なら result に追加する」処理の方がシンプル
- 余計な `level` 配列を作らずに済むため、メモリ効率も良い

#### 実装

```python
class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        if not root:
            return []

        queue = deque([root])
        result = []

        while queue:
            level_size = len(queue)

            for i in range(level_size):
                node = queue.popleft()

                if i == level_size - 1:
                    result.append(node.val)

                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)

        return result
```

#### パフォーマンス

- Time complexity : $O(n)$
- Space complexity: $O(w + h)$
  - $w = \text{the number of nodes in each level}$
  - $h = \text{height of tree}$
  - Step 3 approach does not create a level array, so it is more memory-efficient than Step 1
