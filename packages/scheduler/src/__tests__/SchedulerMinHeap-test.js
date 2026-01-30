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
let push;
let pop;
let peek;

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
    peek = SchedulerMinHeap.peek;
  });

  it('handles basic heap operations', () => {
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

  it('does not access out-of-bounds indices', () => {
    const array = [];
    const heap = new Proxy(array, {
      get(target, prop, receiver) {
        if (typeof prop === 'string') {
          const index = Number(prop);
          if (Number.isInteger(index)) {
            if (index >= target.length) {
              throw new Error(
                `Out of bounds access: ${prop} (length: ${target.length})`,
              );
            }
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    // Add enough items to trigger siftDown with left child but no right child
    push(heap, {sortIndex: 0, id: 0});
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});

    // Current state: [0, 1, 2] (sorted by sortIndex)
    // pop removes 0. Last element (2) is moved to 0. SiftDown starts.
    // Heap becomes [2, 1]. Length is 2.
    // siftDown at index 0. leftIndex=1 (val 1). rightIndex=2 (OOB).
    // If logic accesses rightIndex (2), it will throw.

    expect(pop(heap)).toEqual({sortIndex: 0, id: 0});

    expect(heap.length).toBe(2);
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
  });
});
