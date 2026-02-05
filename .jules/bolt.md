## 2024-05-22 - Scheduler Heap & Set Intersection Optimizations

**Learning:** "Hole Sinking" (or half-exchange) in binary heaps reduces array assignments by 3x per level during sift operations. Instead of swapping (temp=a, a=b, b=temp), we shift (a=b) and fill the hole at the end.
**Action:** Implemented Hole Sinking in `SchedulerMinHeap` (`siftUp`, `siftDown`) and updated `pop` to work with it.

**Learning:** Iterating over the smallest set during intersection reduces complexity to O(min(|A|, |B|)) instead of O(|A|).
**Action:** Optimized `Set_intersect` in `compiler/Utils/utils.ts` to find and iterate over the smallest set.

**Learning:** Explicitly guarding array access with `index < length` prevents V8 deoptimizations (prototype chain lookups) for out-of-bounds access.
**Action:** Added `rightIndex < length ? heap[rightIndex] : (null: any)` check in `SchedulerMinHeap`.
