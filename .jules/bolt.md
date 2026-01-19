## 2026-01-20 - [Optimize SchedulerMinHeap]

**Learning:**
Accessing arrays out of bounds (even if valid in JS) triggers V8 deoptimization (prototype chain lookups).
In `SchedulerMinHeap`, the `siftDown` method unconditionally accessed `heap[rightIndex]` where `rightIndex` could be equal to `length`.
Guarding this access with `rightIndex < length` prevents the deoptimization.

**Action:**
Applied a fix to `packages/scheduler/src/SchedulerMinHeap.js` to guard the access.
Added a regression test using `Proxy` to verify no out-of-bounds accesses occur.
