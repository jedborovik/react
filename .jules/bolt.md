# Bolt Performance Learnings

## 2026-01-26 - SchedulerMinHeap & Set_intersect Optimizations

**Learning:** Accessing array indices out of bounds (e.g., `heap[rightIndex]` where `rightIndex >= length`) can cause V8 to deoptimize functions in hot loops (prototype chain lookups). Guarding these accesses with `index < length` prevents this.

**Action:** Implemented OOB check in `SchedulerMinHeap.siftDown`. Added `packages/scheduler/src/__tests__/SchedulerMinHeap-test.js` with Proxy-based OOB detection to verify.

**Learning:** "Hole Sinking" strategy in binary heaps reduces array assignments by half during `siftUp` and `siftDown`. Instead of swapping (3 assignments: temp=a, a=b, b=temp), we sink/bubble the hole and perform 1 assignment at the end.

**Action:** Implemented Hole Sinking in `SchedulerMinHeap`.

**Learning:** When intersecting sets, iterating over the smallest set reduces complexity from O(|S0| * N) to O(min(|Si|) * N).

**Action:** Optimized `Set_intersect` in `compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts`.
