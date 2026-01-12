## 2024-05-22 - Prevent OOB Access in SchedulerMinHeap
**Learning:** V8 engine de-optimizations can occur when accessing out-of-bounds array indices, as it triggers prototype chain lookups.
**Action:** Guard array accesses in hot paths (like `SchedulerMinHeap`) with bounds checks to ensure consistent performance. Use `index < length ? arr[index] : (undefined: any)` pattern for Flow compatibility.
