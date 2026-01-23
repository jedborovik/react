## 2024-05-23 - [Heap Optimization: Hole Sinking & Bounds Guard]
**Learning:** Optimizing binary heap `pop` operation by sinking the hole to the bottom (Floyd's method) reduces comparisons significantly (from 2*logN to ~1*logN). Additionally, explicitly guarding against out-of-bounds array access (`heap[rightIndex]`) prevents V8 de-optimizations related to prototype chain lookups on missing properties.
**Action:** When implementing or optimizing heaps, consider hole sinking for `pop`. Always guard array accesses in hot loops if the index might be out of bounds.
