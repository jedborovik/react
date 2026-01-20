
## 2026-01-20 - SchedulerMinHeap Out-of-Bounds Optimization
**Learning:** In V8, accessing an array index that is out of bounds can cause de-optimization due to prototype chain lookups. This is common in binary heap `siftDown` implementations where the right child index is computed but not verified before access.
**Action:** Always guard array accesses with an explicit bounds check (e.g., `index < length ? arr[index] : null`) in hot paths to prevent OOB reads and maintain optimal performance.
