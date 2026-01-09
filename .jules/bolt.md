## 2024-05-24 - V8 Optimization: Guarding Array Access
**Learning:** In hot paths like heap operations, unconditional array access (even if guarded later) can trigger V8 deoptimization if the index is out-of-bounds, because it forces a prototype chain lookup.
**Action:** When accessing arrays in performance-critical loops, ensure the index is within bounds *before* the access, using control flow (if/else/continue) rather than type casting where possible.
