## 2026-02-01 - Optimize SchedulerMinHeap and Set_intersect

**Learning:**
- `SchedulerMinHeap` performance can be improved by using "Hole Sinking" to reduce array writes during `siftUp` and `siftDown`.
- Out-of-bounds array access in `SchedulerMinHeap` (specifically `heap[rightIndex]` when `rightIndex >= length`) can cause V8 de-optimizations and issues with Proxy-based testing.
- `Set_intersect` complexity can be reduced from O(N * M) to O(min(N) * M) by iterating over the smallest set.

**Action:**
- Implemented Hole Sinking in `SchedulerMinHeap.js`.
- Added explicit boundary check for right child in `siftDown`.
- Optimized `Set_intersect` in `compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts` to iterate over the smallest set.
