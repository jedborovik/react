## 2024-05-23 - [Hole Sinking Optimization]
**Learning:** `SchedulerMinHeap` used standard swap-based heap operations. "Hole Sinking" (deferring the write of the target node until its final position is found) reduces array writes by half in the bubble path.
**Action:** When implementing heaps or similar structures, prefer hole sinking over repeated swapping to minimize memory traffic.
