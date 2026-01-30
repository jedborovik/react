## 2024-05-23 - Hole Sinking in Heaps
**Learning:** In binary heap implementations (specifically `SchedulerMinHeap`), using "hole sinking" in `siftUp` and `siftDown` reduces the number of array assignments by 50% per iteration (1 write vs 2 swaps).
**Action:** When implementing or optimizing heap-based data structures, favor hole sinking over repeated swapping to minimize memory writes.
