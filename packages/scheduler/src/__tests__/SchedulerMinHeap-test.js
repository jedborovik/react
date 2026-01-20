/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @jest-environment node
 */

'use strict';

let SchedulerMinHeap;

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  it('avoids out-of-bounds access in siftDown', () => {
    const {push, pop} = SchedulerMinHeap;

    // We want to detect if `heap[rightIndex]` is accessed when `rightIndex >= length`.
    // We can do this by using a Proxy as the heap array.

    const accessedIndices = new Set();
    const heap = new Proxy([], {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          // Check if index is out of bounds relative to the current length
          if (index >= target.length) {
              accessedIndices.add(index);
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Create initial state: [1, 2, 3]
    // Indices: 0, 1, 2
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    // Clear accesses from setup
    accessedIndices.clear();

    // Popping the first element (1) will move the last element (3) to index 0.
    // Heap becomes [3, 2]. Length is 2.
    // siftDown is called for node 3 at index 0.
    // index=0. leftIndex=1 (value 2).
    // rightIndex=2.
    // rightIndex (2) is NOT < length (2).
    // So logic should NOT use right child.
    // BUT current implementation accesses heap[2] unconditionally.

    pop(heap);

    // We assert that NO OOB access happened.
    // This expects the FIX to be in place.
    // Currently, this should FAIL if I write `toBe(false)`.
    // I want to confirm it fails first.

    expect(accessedIndices.has(2)).toBe(false);
  });
});
