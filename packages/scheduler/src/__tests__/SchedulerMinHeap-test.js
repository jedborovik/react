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

  it('handles heaps with even number of elements correctly (avoiding OOB access issues)', () => {
    // We want to test siftDown behavior when a node has a left child but no right child.
    // This happens when the heap size is even.
    // For example, if heap size is 2. Index 0 has left child at 1, right child at 2 (OOB).

    const heap = [];
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    // Heap should be [ {sortIndex: 1, id: 1}, {sortIndex: 2, id: 2} ]

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(heap.length).toBe(2);

    // Now pop the top. This will take the last element (id: 2) and put it at index 0.
    // Then siftDown(heap, node={id: 2}, i=0).
    // heap size is 1. Wait, if heap size is 1, loop condition `index < halfLength` (0 < 0) is false. No siftDown.

    // We need a case where index < halfLength is true, so halfLength > 0 => length > 1.
    // And we need rightIndex == length.
    // rightIndex = (index + 1) * 2.
    // So we need (index + 1) * 2 == length.
    // If index is 0, length needs to be 2.
    // But if length is 2, halfLength is 1. index (0) < 1 is true.
    // So popping from a heap of size 3 (resulting in size 2) triggers siftDown on size 2.

    push(heap, {sortIndex: 3, id: 3});
    // Heap: [1, 2, 3] (simplified)

    // Pop 1.
    // Last is 3. heap[0] becomes 3. Heap size becomes 2.
    // siftDown(heap, 3, 0).
    // index = 0. length = 2. halfLength = 1.
    // 0 < 1 is true.
    // leftIndex = 1.
    // rightIndex = 2.
    // heap[rightIndex] is OOB access!

    const popped = pop(heap);
    expect(popped).toEqual({sortIndex: 1, id: 1});
    expect(heap).toHaveLength(2);
    expect(peek(heap)).toEqual({sortIndex: 2, id: 2});
  });

  it('sorts correctly with many elements', () => {
    const heap = [];
    const elements = [
      {sortIndex: 5, id: 5},
      {sortIndex: 2, id: 2},
      {sortIndex: 8, id: 8},
      {sortIndex: 1, id: 1},
      {sortIndex: 9, id: 9},
      {sortIndex: 3, id: 3},
    ];

    elements.forEach(el => push(heap, el));

    const sorted = [];
    while (heap.length > 0) {
      sorted.push(pop(heap));
    }

    expect(sorted).toEqual([
      {sortIndex: 1, id: 1},
      {sortIndex: 2, id: 2},
      {sortIndex: 3, id: 3},
      {sortIndex: 5, id: 5},
      {sortIndex: 8, id: 8},
      {sortIndex: 9, id: 9},
    ]);
  });
});
