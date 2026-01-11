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

  it('handles a binary min heap correctly', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 2});

    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('maintains heap property with multiple elements', () => {
    const heap = [];
    // Insert in reverse order
    for (let i = 10; i >= 0; i--) {
        push(heap, {sortIndex: i, id: i});
    }

    let prev = -1;
    while (heap.length > 0) {
        const node = pop(heap);
        expect(node.sortIndex).toBeGreaterThan(prev);
        prev = node.sortIndex;
    }
  });

  it('handles heap with 2 elements during siftDown (triggers OOB access logic)', () => {
      // Logic check:
      // We want to trigger the case where we siftDown on a heap of size 2.
      // This happens when we have 3 elements, pop one, and the remaining 2 are re-ordered.

      const heap = [];
      push(heap, {sortIndex: 1, id: 1});
      push(heap, {sortIndex: 2, id: 2});
      push(heap, {sortIndex: 3, id: 3});

      // Heap is [1, 2, 3] (or similar valid heap).
      // pop() removes 1.
      // Last is 3.
      // heap[0] = 3. Heap is [3, 2].
      // siftDown(heap, 3, 0).
      // Length = 2. halfLength = 1. index = 0.
      // 0 < 1.
      // rightIndex = 2.
      // heap[2] is accessed.

      const popped = pop(heap);
      expect(popped).toEqual({sortIndex: 1, id: 1});
      expect(heap.length).toBe(2);

      // The new root should be 2.
      expect(peek(heap)).toEqual({sortIndex: 2, id: 2});

      const popped2 = pop(heap);
      expect(popped2).toEqual({sortIndex: 2, id: 2});

      const popped3 = pop(heap);
      expect(popped3).toEqual({sortIndex: 3, id: 3});
  });
});
