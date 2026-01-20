## 2024-05-22 - SchedulerMinHeap Tests
**Learning:** `SchedulerMinHeap.js` is an internal module and not directly exported or tested in `packages/scheduler`. To test it, I need to create a test file in `packages/scheduler/src/__tests__/`. I should use `jest.resetModules()` and require the file relative to the test.
**Action:** Create `packages/scheduler/src/__tests__/SchedulerMinHeap-test.js` to reproduce the OOB access and verify the fix.
