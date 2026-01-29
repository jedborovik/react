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

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 5)); // Smaller sortIndex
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

  it('handles ties with id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10)); // Same sortIndex, larger id
    push(heap, createNode(0, 10)); // Same sortIndex, smaller id

    expect(pop(heap)).toEqual({id: 0, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
  });

  it('correctly maintains heap property with random insertions', () => {
    const heap = [];
    const expected = [];
    const n = 100;
    for (let i = 0; i < n; i++) {
        const sortIndex = Math.floor(Math.random() * 1000);
        const node = createNode(i, sortIndex);
        push(heap, node);
        expected.push(node);
    }

    // Sort expected based on the comparator in SchedulerMinHeap
    // compare sortIndex first, then id
    expected.sort((a, b) => {
        const diff = a.sortIndex - b.sortIndex;
        return diff !== 0 ? diff : a.id - b.id;
    });

    for (let i = 0; i < n; i++) {
        expect(pop(heap)).toEqual(expected[i]);
    }
  });
});
