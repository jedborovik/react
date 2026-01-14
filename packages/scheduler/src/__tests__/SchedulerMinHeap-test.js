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

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('handles a heap with 3 elements (triggering siftDown with even length)', () => {
    // This test aims to reproduce the scenario where siftDown runs on a heap of length 2
    // (which happens after popping from a heap of length 3), causing a potential out-of-bounds
    // access for the right child.

    const heap = [];
    const n1 = createNode(1, 1);
    const n2 = createNode(2, 2);
    const n3 = createNode(3, 3);

    push(heap, n1);
    push(heap, n2);
    push(heap, n3);

    // Heap should be [n1, n2, n3] (sorted by sortIndex)
    expect(peek(heap)).toBe(n1);
    expect(heap).toHaveLength(3);

    // Pop n1. Heap becomes [n3, n2] then sifts down.
    // Length is 2. halfLength is 1. index 0 < 1.
    // leftIndex = 1. rightIndex = 2.
    // Accessing heap[2] should be avoided if possible, though JS returns undefined.
    const popped = pop(heap);
    expect(popped).toBe(n1);
    expect(heap).toHaveLength(2);
    expect(peek(heap)).toBe(n2);

    // Pop n2
    const popped2 = pop(heap);
    expect(popped2).toBe(n2);
    expect(heap).toHaveLength(1);
    expect(peek(heap)).toBe(n3);

    // Pop n3
    const popped3 = pop(heap);
    expect(popped3).toBe(n3);
    expect(heap).toHaveLength(0);
  });
});
