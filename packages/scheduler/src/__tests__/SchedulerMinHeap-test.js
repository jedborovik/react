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

  it('detects out-of-bounds access during siftDown', () => {
    // Create a heap with 3 items.
    // Index 0: 1
    // Index 1: 2
    // Index 2: 3
    const heap = [];
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(heap.length).toBe(3);

    // Wrap the heap in a Proxy to detect out-of-bounds access
    const proxyHeap = new Proxy(heap, {
      get(target, prop) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
             throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
          }
        }
        return Reflect.get(target, prop);
      },
    });

    // pop() on a heap of size 3 will:
    // 1. Take first (idx 0).
    // 2. Pop last (idx 2). Heap size becomes 2.
    // 3. Put last at idx 0.
    // 4. Call siftDown(heap, last, 0).
    // Inside siftDown:
    //   length = 2. halfLength = 1. index = 0.
    //   0 < 1 is true.
    //   leftIndex = 1.
    //   rightIndex = 2.
    //   right = heap[rightIndex] -> heap[2].
    //   Index 2 is >= length (2).
    //   The Proxy should throw.

    expect(() => {
      pop(proxyHeap);
    }).not.toThrow();
  });

  it('correctly handles basic heap operations', () => {
    const heap = [];
    push(heap, {sortIndex: 5, id: 1});
    push(heap, {sortIndex: 3, id: 2});
    push(heap, {sortIndex: 1, id: 3});
    push(heap, {sortIndex: 4, id: 4});
    push(heap, {sortIndex: 2, id: 5});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 5});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 4, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 5, id: 1});
    expect(pop(heap)).toBe(null);
  });
});
