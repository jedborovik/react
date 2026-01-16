/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @jest-environment node
 */

'use strict';

describe('SchedulerMinHeap', () => {
  let push;
  let pop;
  let peek;

  beforeEach(() => {
    jest.resetModules();
    const SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
    peek = SchedulerMinHeap.peek;
  });

  it('avoids out-of-bounds array access in siftDown', () => {
    // Create a real array for the heap
    const heap = [];

    // Track out of bounds accesses
    const outOfBoundsAccesses = [];

    // Create a Proxy to intercept array accesses
    const heapProxy = new Proxy(heap, {
      get(target, prop, receiver) {
        // Check if prop is an integer index
        if (typeof prop === 'string' && /^\d+$/.test(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
            outOfBoundsAccesses.push(index);
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Populate the heap with 3 items.
    // 3 items: root (0), left (1), right (2).
    // When we pop, we remove root. move last (2) to root (0). length becomes 2.
    // siftDown starts at 0.
    // length = 2. halfLength = 1. index = 0. 0 < 1 is true.
    // leftIndex = 1.
    // rightIndex = 2.
    // heap[2] is accessed. But length is 2. So index 2 is out of bounds.

    push(heapProxy, {sortIndex: 1, id: 1});
    push(heapProxy, {sortIndex: 2, id: 2});
    push(heapProxy, {sortIndex: 3, id: 3});

    expect(heap.length).toBe(3);
    expect(outOfBoundsAccesses.length).toBe(0);

    // Pop should trigger siftDown
    pop(heapProxy);

    // We expect NO outOfBoundsAccesses now.
    expect(outOfBoundsAccesses.length).toBe(0);
  });
});
