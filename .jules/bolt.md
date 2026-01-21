## 2024-03-24 - [Avoid Out-of-Bounds Access in Hot Loops]
**Learning:** In V8 (and other JS engines), accessing an array index out of bounds (even if the result is `undefined`) can trigger deoptimizations or cause the engine to walk the prototype chain. In hot paths like the Scheduler's min-heap `siftDown` loop, this can be a performance bottleneck.
**Action:** Always check bounds (e.g., `index < length`) before accessing array elements in performance-critical loops. Use a ternary with a cast (e.g., `index < length ? arr[index] : (null: any)`) to satisfy Flow while preventing the access.
