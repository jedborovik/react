## 2024-05-22 - [Optimizing SchedulerMinHeap with Hole Sinking]
**Learning:** In binary heap implementations (specifically `SchedulerMinHeap`), utilizing the "Hole Sinking" optimization in both `siftUp` and `siftDown` functions reduces array writes by deferring the assignment of the target node until the final position is found. This avoids repeated swapping of elements during the traversal.
**Action:** When implementing or optimizing heap structures, prefer moving the hole instead of swapping elements to minimize memory writes.
