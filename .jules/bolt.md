## 2026-01-23 - Optimize SchedulerMinHeap and Set_intersect

**Learning:**
- V8 deoptimizes functions that access arrays out of bounds (even if the result is just `undefined`). In hot paths like `SchedulerMinHeap.siftDown`, explicitly guarding against `index < length` prevents this deopt.
- Iterating over the smallest set in `Set_intersect` reduces complexity from O(|FirstSet| * N) to O(min(|Set|) * N).
- "Hole sinking" (deferred assignment) in heap operations reduces array writes by half (1 write vs 2 writes per level).

**Action:**
- Applied OOB guard and hole sinking to `SchedulerMinHeap.js`.
- Applied smallest-set iteration to `Utils/utils.ts`.
- Added regression tests.
