## 2024-05-22 - Scheduler Heap Optimization
**Learning:** In `SchedulerMinHeap`, checking `index < halfLength` is insufficient to prevent accessing `heap[rightIndex]` when `rightIndex == length`. This causes out-of-bounds access which is a deoptimization risk.
**Action:** Always verify bounds for children access in heaps, even if the loop condition seems to imply safety for one child. Use `rightIndex < length ? heap[rightIndex] : (undefined: any)` pattern in Flow.
