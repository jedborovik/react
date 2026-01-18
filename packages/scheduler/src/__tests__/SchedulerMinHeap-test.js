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

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 5)); // Smaller sortIndex, should bubble up
    push(heap, createNode(3, 20));

    expect(peek(heap)).toEqual({id: 2, sortIndex: 5});
    expect(heap.length).toBe(3);

    expect(pop(heap)).toEqual({id: 2, sortIndex: 5});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 10});
    expect(heap.length).toBe(2);

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(peek(heap)).toEqual({id: 3, sortIndex: 20});
    expect(heap.length).toBe(1);

    expect(pop(heap)).toEqual({id: 3, sortIndex: 20});
    expect(peek(heap)).toBe(null);
    expect(heap.length).toBe(0);
  });

  it('handles tasks with same sortIndex (stable sort by id)', () => {
    const heap = [];
    push(heap, createNode(2, 10));
    push(heap, createNode(1, 10)); // Same sortIndex, smaller id, should be first
    push(heap, createNode(3, 10));

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 10});
  });

  it('handles boundary conditions (length 2)', () => {
    const heap = [];
    // Length 2 heap: 1 parent, 1 left child.
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20));

    // Pop the root (10). The last node (20) moves to root.
    // siftDown: index=0, length=1. halfLength=0. loop doesn't run.
    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(heap.length).toBe(1);
    expect(peek(heap)).toEqual({id: 2, sortIndex: 20});

    // Reset
    heap.length = 0;
    push(heap, createNode(1, 20));
    push(heap, createNode(2, 10)); // 10 is root.
    // Pop (10). 20 moves to root.
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 20});
  });

  it('handles boundary conditions (length 3)', () => {
    const heap = [];
    // Length 3 heap: 1 parent, 1 left child, 1 right child.
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20));
    push(heap, createNode(3, 30));

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    // Now heap has [30, 20] (conceptually) -> siftDown.
    // Root becomes 30. Left child is 20. Right child is undefined (out of bounds).
    // siftDown should swap 30 with 20.
    expect(peek(heap)).toEqual({id: 2, sortIndex: 20});
    expect(heap.length).toBe(2);
  });

  it('correctly sifts down with multiple levels', () => {
    const heap = [];
    //      1
    //    10 11
    //  20 21 22 23
    push(heap, createNode(1, 1));
    push(heap, createNode(2, 10));
    push(heap, createNode(3, 11));
    push(heap, createNode(4, 20));
    push(heap, createNode(5, 21));
    push(heap, createNode(6, 22));
    push(heap, createNode(7, 23));

    expect(pop(heap)).toEqual({id: 1, sortIndex: 1});
    // Last element (7: 23) moves to top.
    // 23 vs 10, 11. 10 is smaller. Swap 23 with 10.
    // 23 vs 20, 21. 20 is smaller. Swap 23 with 20.
    // Heap top should be 10.
    expect(peek(heap)).toEqual({id: 2, sortIndex: 10});
  });

  it('handles edge case where right child index is out of bounds', () => {
      // This is the specific case we are optimizing for, to ensure no crashes or incorrect logic.
      const heap = [];
      push(heap, createNode(1, 10));
      push(heap, createNode(2, 20));
      // Heap: [10, 20]
      // Pop 10. 20 moves to 0. Length is 1. siftDown called with i=0.
      // halfLength = 0. loop: index(0) < halfLength(0) is false.
      // So loop doesn't run.

      // We need a case where loop runs but rightIndex is out of bounds.
      // index < halfLength ensures leftIndex < length.
      // If length is even, say 2. halfLength is 1.
      // 0 < 1 is true.
      // leftIndex = 1. rightIndex = 2.
      // length is 2. rightIndex < length is FALSE.
      // So right child does not exist.

      // Let's create a heap of size 2.
      // But we pop.
      // If we have 3 elements. [10, 20, 30].
      // Pop 10. Last is 30.
      // Heap becomes [30, 20]. Length 2.
      // siftDown(heap, 30, 0).
      // length=2. halfLength=1. index=0.
      // 0 < 1. Loop runs.
      // leftIndex = 1. rightIndex = 2.
      // right = heap[2] (undefined).
      // compare(left(20), node(30)) -> 20 < 30. True.
      //   if (rightIndex(2) < length(2) && ...) -> False.
      //   else -> swap 30 with 20.
      //   index = 1.
      // Loop: 1 < 1 False.
      // Correct.

      const heap2 = [];
      push(heap2, createNode(1, 10));
      push(heap2, createNode(2, 20));
      push(heap2, createNode(3, 30));

      pop(heap2);
      expect(peek(heap2)).toEqual({id: 2, sortIndex: 20});
  });
});
