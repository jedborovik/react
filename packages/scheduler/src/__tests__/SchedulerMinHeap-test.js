/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 */

'use strict';

describe('SchedulerMinHeap', () => {
  let SchedulerMinHeap;
  let push;
  let pop;
  let peek;

  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
    peek = SchedulerMinHeap.peek;
  });

  it('avoids accessing out-of-bounds indices', () => {
    // We want to verify that when popping an element, we don't access
    // an index that is out of bounds.

    // Create a heap with 3 elements to ensure siftDown runs with length 2.
    const heap = [];
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(heap.length).toBe(3);

    let outOfBoundsAccessLog = [];
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          // Check if the access is out of bounds relative to the current length
          if (index >= target.length) {
            outOfBoundsAccessLog.push(index);
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Popping.
    // heap.pop() retrieves index 2 (length is 3). Valid.
    // Then length becomes 2.
    // siftDown runs.
    // If it accesses index 2, length is 2. 2 >= 2. Out of bounds.
    pop(proxyHeap);

    // Check if any out of bounds access occurred.
    // After optimization, this should be empty.
    expect(outOfBoundsAccessLog).toEqual([]);
  });
});
