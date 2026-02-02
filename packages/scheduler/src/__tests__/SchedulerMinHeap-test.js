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

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 1});
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 2});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 2, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('maintains heap property with multiple elements', () => {
    const heap = [];
    const elements = [
      {sortIndex: 10, id: 1},
      {sortIndex: 5, id: 2},
      {sortIndex: 20, id: 3},
      {sortIndex: 2, id: 4},
      {sortIndex: 15, id: 5},
    ];

    elements.forEach(el => push(heap, el));

    let prev = pop(heap);
    while (heap.length > 0) {
      const next = pop(heap);
      expect(prev.sortIndex).toBeLessThanOrEqual(next.sortIndex);
      prev = next;
    }
  });

  it('does not access out-of-bounds index', () => {
    const heap = [];

    // Proxy to trap array access
    const handler = {
      get(target, prop) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
             throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
          }
        }
        return Reflect.get(target, prop);
      }
    };

    const proxyHeap = new Proxy(heap, handler);

    // Case 1: Heap with 2 elements.
    // When popping, the last element (index 1) moves to root (index 0).
    // Length becomes 1.
    // siftDown starts at 0.
    // leftIndex = 1.
    // rightIndex = 2.
    // heap[leftIndex] (heap[1]) is OOB! Wait.
    // If length is 1, halfLength is 0. Loop `index < halfLength` (0 < 0) is false.
    // So for length 1, siftDown doesn't run.

    // We need siftDown to run.
    // Need length >= 2.
    // If length is 2. halfLength is 1. Loop runs for index 0.
    // leftIndex = 1. Valid (last element).
    // rightIndex = 2. Invalid (OOB).
    // The current code accesses heap[2] unconditionally.

    push(proxyHeap, {sortIndex: 1, id: 1});
    push(proxyHeap, {sortIndex: 2, id: 2});
    push(proxyHeap, {sortIndex: 3, id: 3});

    // Heap: [1, 2, 3] (Length 3)
    // Pop 1. 3 moves to root. Length becomes 2.
    // siftDown(3, 0).
    // Loop runs (0 < 1).
    // leftIndex = 1 (Value: 2).
    // rightIndex = 2 (Value: undefined).
    // Accessing heap[2] should throw.

    expect(() => {
        pop(proxyHeap);
    }).not.toThrow();
  });
});
