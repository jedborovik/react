## 2024-10-24 - SchedulerMinHeap Hole Sinking

**Learning:**
The `SchedulerMinHeap` implementation used standard swapping in `siftUp` and `siftDown`, which involves 3 writes per level. Using the "Hole Sinking" technique reduces this to 1 write per level by deferring the final assignment of the target node.

**Action:**
Implemented Hole Sinking in `siftUp` and `siftDown` and added regression tests.
