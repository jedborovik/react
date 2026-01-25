## 2024-03-22 - SchedulerMinHeap and Set_intersect Optimizations

**Learning:**
1.  Heap operations (`siftUp`, `siftDown`) can be optimized using "Hole Sinking" to reduce array writes by deferring assignment of the target node.
2.  Explicitly checking `rightIndex < length` before accessing `heap[rightIndex]` in heaps prevents V8 deoptimizations due to out-of-bounds access (prototype chain lookup).
3.  Set intersection complexity can be reduced from O(N * |First|) to O(N * |Smallest|) by iterating over the smallest set.

**Action:**
Applied these optimizations to `packages/scheduler/src/SchedulerMinHeap.js` and `compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts`. Added tests to verify correctness.
