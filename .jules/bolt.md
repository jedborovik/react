## 2026-01-24 - Optimize SchedulerMinHeap and Set_intersect

**Learning:**
- `SchedulerMinHeap.siftDown` was accessing `heap[rightIndex]` unconditionally, which causes V8 de-optimization (prototype chain lookup) when `rightIndex` is out of bounds.
- `SchedulerMinHeap` operations can be optimized using "Hole Sinking" to reduce array writes by half.
- `Set_intersect` was iterating over the first set, which is O(|S0| * K). Iterating over the smallest set reduces this to O(min(|S|) * K).

**Action:**
- Added OOB check in `SchedulerMinHeap.siftDown`.
- Implemented Hole Sinking in `SchedulerMinHeap`.
- Optimized `Set_intersect` to iterate over the smallest set.
