## 2024-10-24 - Optimization of SchedulerMinHeap and Set_intersect

**Learning:** "Hole Sinking" optimization in binary heaps reduces assignment operations by approx 50% during siftUp/siftDown by deferring the placement of the target node.
**Action:** Implemented hole sinking in `SchedulerMinHeap` `siftUp` and `siftDown`.

**Learning:** Iterating over the smallest set during intersection reduces complexity from O(N*M) to O(min(N)*M).
**Action:** Implemented sorting by size in `Set_intersect` in `compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts`.
