## 2024-05-23 - Guard Array Access in Hot Loops
**Learning:** In binary heap implementations, accessing `heap[rightIndex]` without checking `rightIndex < length` can lead to out-of-bounds access. While logically harmless if the value is unused, it triggers V8 de-optimizations (prototype chain lookup) and is a performance anti-pattern.
**Action:** Always guard array access in hot loops. Use ternary checks `index < length ? arr[index] : null` to safely access optional elements.
