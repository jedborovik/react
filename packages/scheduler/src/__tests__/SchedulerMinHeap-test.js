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

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('handles basic push and pop operations', () => {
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
    expect(peek(heap)).toBeNull();
  });

  it('handles ties with task id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10));
    push(heap, createNode(3, 10));

    // Should come out in order of ID because sortIndex is same
    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 10});
  });

  it('handles out of bounds access gracefully', () => {
    // This test specifically targets the case where a heap has 2 elements.
    // When popping, we are left with 1 element.
    // If we had 3 elements, popping leaves 2.
    // siftDown is called.
    const heap = [];
    push(heap, createNode(1, 10)); // index 0
    push(heap, createNode(2, 20)); // index 1
    push(heap, createNode(3, 30)); // index 2

    // [10, 20, 30]
    // pop 10. move 30 to 0. [30, 20]
    // siftDown(30). left=20. right=undefined.
    // 20 < 30. swap. [20, 30].

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 20});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 30});
  });
});
