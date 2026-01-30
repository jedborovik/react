## 2026-01-26 - SchedulerMinHeap and Set_intersect Optimizations

**Learning:**
1.  **Hole Sinking in Heaps:** Reducing array writes in binary heap operations (`siftUp`, `siftDown`) by deferring the assignment of the moving node ("hole sinking") significantly reduces memory traffic.
2.  **OOB Access Prevention:** Explicitly checking array bounds (`rightIndex < length`) before accessing `heap[rightIndex]` prevents V8 de-optimizations caused by prototype chain lookups on out-of-bounds access.
3.  **Set Intersection:** Iterating over the smallest set when intersecting multiple sets reduces complexity from O(|S0| * N) to O(min(|Si|) * N).

**Action:**
1.  Applied hole sinking and OOB guards to `SchedulerMinHeap`.
2.  Optimized `Set_intersect` in React Compiler.
3.  Added regression tests using Proxy to detect OOB access.
