## 2024-05-22 - Heap Hole Sinking
**Learning:** Optimizing binary heap operations by deferring the assignment of the target node (hole sinking) significantly reduces the number of array writes in `siftUp` and `siftDown`.
**Action:** Apply this pattern when implementing or optimizing heap-based priority queues.
