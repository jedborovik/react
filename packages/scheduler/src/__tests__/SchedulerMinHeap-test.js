/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @jest-environment node
 */

'use strict';

let SchedulerMinHeap;

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('maintains the heap property', () => {
    const {push, pop, peek} = SchedulerMinHeap;
    const heap = [];

    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20));
    push(heap, createNode(3, 5));

    expect(peek(heap)).toEqual({id: 3, sortIndex: 5});

    expect(pop(heap)).toEqual({id: 3, sortIndex: 5});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 10});

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(peek(heap)).toEqual({id: 2, sortIndex: 20});

    expect(pop(heap)).toEqual({id: 2, sortIndex: 20});
    expect(peek(heap)).toBe(null);
  });

  it('handles even length heaps without out-of-bounds access', () => {
     // This test attempts to detect out-of-bounds access.
     // We can use a Proxy to spy on array access.
     const {push, pop} = SchedulerMinHeap;

     const actualArray = [];
     const heap = new Proxy(actualArray, {
        get(target, prop, receiver) {
            if (typeof prop === 'string' && !isNaN(prop)) {
                const index = parseInt(prop, 10);
                if (index >= target.length) {
                    throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
                }
            }
            return Reflect.get(target, prop, receiver);
        }
     });

     // We want to trigger siftDown on a heap where a node has a left child but no right child.
     // This happens when length is even.
     // e.g. nodes at indices 0, 1. Length is 2.

     push(heap, createNode(1, 1)); // index 0
     push(heap, createNode(2, 2)); // index 1
     push(heap, createNode(3, 3)); // index 2

     // Heap is [1, 2, 3]. Length 3.
     // Pop removes 1. Moves 3 to 0. calls siftDown(heap, 3, 0).
     // Heap becomes [3, 2]. Length 2.
     // siftDown(heap, node=3, i=0).
     // leftIndex = 1. left = heap[1] = 2.
     // rightIndex = 2.
     // right = heap[2] -> This should THROW if unoptimized because rightIndex (2) == length (2).

     pop(heap);
  });
});
