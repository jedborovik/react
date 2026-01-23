## 2026-01-23 - SchedulerMinHeap Optimization
**Learning:** Replacing the standard "siftDown" approach in `SchedulerMinHeap.pop` with a "Hole Sinking" strategy (sinking the hole to a leaf and then sifting up) reduces comparisons from 2*logN to ~1*logN.
**Action:** Implemented hole sinking in `pop` and removed `siftDown`.

## 2026-01-23 - Set Intersection Optimization
**Learning:** Iterating over the smallest set when intersecting multiple sets significantly reduces the number of lookups (O(min(|S|) * K)).
**Action:** Optimized `Set_intersect` in `utils.ts` to find and iterate over the smallest set.
