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

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('maintains min-heap invariant', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 5));
    push(heap, createNode(3, 20));
    push(heap, createNode(4, 1));
    push(heap, createNode(5, 15));

    expect(heap.length).toBe(5);
    expect(peek(heap).sortIndex).toBe(1);

    expect(pop(heap).sortIndex).toBe(1);
    expect(pop(heap).sortIndex).toBe(5);
    expect(pop(heap).sortIndex).toBe(10);
    expect(pop(heap).sortIndex).toBe(15);
    expect(pop(heap).sortIndex).toBe(20);
    expect(heap.length).toBe(0);
  });

  it('handles ties with id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10));
    push(heap, createNode(3, 10));

    expect(pop(heap).id).toBe(1);
    expect(pop(heap).id).toBe(2);
    expect(pop(heap).id).toBe(3);
  });

  it('handles edge case where right child is out of bounds', () => {
    // This test specifically targets the case where a node has a left child
    // but no right child during siftDown.
    // In a 0-indexed heap:
    // Index 0: left=1, right=2
    // If heap size is 2, index 0 has left child at 1, but right child at 2 is out of bounds.

    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20)); // Index 1

    // Heap: [10, 20]
    // Pop 10. Last element (20) moves to 0.
    // Heap before siftDown: [20]. Length is 1. No children.
    expect(pop(heap).sortIndex).toBe(10);
    expect(pop(heap).sortIndex).toBe(20);

    // We need 3 elements to trigger siftDown with missing right child.
    // Push 3 elements.
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20));
    push(heap, createNode(3, 30));
    // Heap: [10, 20, 30]

    // Pop 10.
    // Last element 30 moves to index 0.
    // Heap: [30, 20]. Length 2.
    // siftDown(heap, node=30, i=0).
    // index=0. leftIndex=1. rightIndex=2. length=2.
    // left=20. right=undefined (out of bounds).
    // compare(left, node) -> 20 < 30 -> true.
    // Current code: checks rightIndex < length && compare(right, left).
    // 2 < 2 is false.
    // So it swaps with left (20).
    // Heap becomes [20, 30].

    expect(pop(heap).sortIndex).toBe(10);
    expect(pop(heap).sortIndex).toBe(20);
    expect(pop(heap).sortIndex).toBe(30);
  });
});
