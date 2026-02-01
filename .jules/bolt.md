## 2024-05-22 - [SchedulerMinHeap Optimization]
**Learning:** The `SchedulerMinHeap` implementation used standard swapping in `siftUp` and `siftDown`, which incurs 3 assignments per level. A "hole sinking" approach reduces this to 1 assignment per level plus 1 at the end, halving the write operations.
**Action:** When optimizing heap-based structures, always prefer the "hole sinking" method over swapping to minimize array writes.
