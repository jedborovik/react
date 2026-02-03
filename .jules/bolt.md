## 2024-10-24 - Scheduler MinHeap Optimization
**Learning:** The `SchedulerMinHeap` uses a binary heap. Standard `siftUp` and `siftDown` implementations swap elements at each level, causing multiple array writes. Using "hole sinking" (keeping the moving node in a variable and only writing to the array when the final position is found) reduces array writes by half, improving performance.
**Action:** Implemented hole sinking in `siftUp` and `siftDown` in `packages/scheduler/src/SchedulerMinHeap.js`.

## 2024-10-24 - Set Intersection Optimization
**Learning:** Intersecting multiple sets by iterating over the first set is inefficient if the first set is large. Iterating over the smallest set reduces complexity to O(min(|Set|)).
**Action:** Optimized `Set_intersect` in `compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts` to find and iterate over the smallest set.
