/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 */

'use strict';

let SchedulerMinHeap;

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  it('correctly handles heap operations with correct access bounds', () => {
    // This test specifically targets the case where the heap has a small number of elements
    // to verify that we don't access out of bounds, especially in siftDown.
    // While we can't easily detect the V8 deopt, we can verify correctness.

    const heap = [];
    const push = SchedulerMinHeap.push;
    const pop = SchedulerMinHeap.pop;
    const peek = SchedulerMinHeap.peek;

    const nodeA = {id: 1, sortIndex: 1};
    const nodeB = {id: 2, sortIndex: 2};
    const nodeC = {id: 3, sortIndex: 3};

    // Push elements
    push(heap, nodeC);
    push(heap, nodeB);
    push(heap, nodeA);

    expect(peek(heap)).toBe(nodeA);
    expect(heap.length).toBe(3);

    // Pop the smallest (nodeA)
    // The heap logic will move the last element (nodeC) to index 0, then siftDown.
    // Heap before siftDown: [nodeC, nodeB] (length 2)
    // index=0, leftIndex=1, rightIndex=2 (OOB)
    // This triggers the path where rightIndex == length.
    const popped1 = pop(heap);
    expect(popped1).toBe(nodeA);
    expect(heap.length).toBe(2);
    expect(peek(heap)).toBe(nodeB);

    // Pop the next smallest (nodeB)
    const popped2 = pop(heap);
    expect(popped2).toBe(nodeB);
    expect(heap.length).toBe(1);
    expect(peek(heap)).toBe(nodeC);

    // Pop the last one (nodeC)
    const popped3 = pop(heap);
    expect(popped3).toBe(nodeC);
    expect(heap.length).toBe(0);
    expect(peek(heap)).toBe(null);
  });
});
