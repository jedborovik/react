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

  it('sorts tasks by sortIndex', () => {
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
    expect(pop(heap)).toBe(null);
  });

  it('breaks ties with id', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
  });

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('guards against OOB access for right child', () => {
    const heap = new Proxy([], {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
            throw new Error(`OOB access at index ${index} with length ${target.length}`);
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    push(heap, {sortIndex: 1, id: 1}); // Root
    push(heap, {sortIndex: 2, id: 2}); // Left
    push(heap, {sortIndex: 3, id: 3}); // Right

    // Heap: [1, 2, 3]
    // pop() -> returns 1.
    // Moves 3 to pos 0. Heap becomes [3, 2]. length=2.
    // siftDown(heap, 3, 0).
    // index=0. halfLength=1. Loop runs.
    // leftIndex=1. rightIndex=2.
    // checks heap[1] (ok).
    // Should NOT check heap[2].

    expect(() => pop(heap)).not.toThrow();
    expect(heap.length).toBe(2);
    // Resulting heap should be sorted: [2, 3] (id 2 is smaller than id 3, sortIndex same)
    // Wait, 3 was moved to 0. 2 is at 1.
    // siftDown compares 2 and 3. 2 is smaller.
    // 3 is swapped with 2? No, hole sinking.
    // left=2. right=null.
    // 2 < 3.
    // heap[0] = 2. index = 1.
    // Loop continues? index=1. halfLength=1. 1 < 1 False.
    // Loop ends.
    // heap[1] = 3.
    // Heap: [2, 3].
    expect(heap[0]).toEqual({sortIndex: 2, id: 2});
    expect(heap[1]).toEqual({sortIndex: 3, id: 3});
  });
});
