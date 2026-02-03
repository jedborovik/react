## 2024-05-22 - Heap Optimization: Hole Sinking
**Learning:** "Hole Sinking" (or sifting without swapping) in binary heaps significantly reduces array writes (by 50% in the loop) compared to the standard swap-based implementation. Instead of `swap(parent, node)`, we move `parent` to the hole and keep `node` in a register/variable, only writing it once the final position is found.
**Action:** When implementing or optimizing binary heaps or similar priority queue structures, always prefer the hole sinking approach to minimize memory traffic and improve performance in hot paths like schedulers.
