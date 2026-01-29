/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 * @jest-environment node
 */

'use strict';

let push;
let pop;
let peek;

describe('SchedulerMinHeap', () => {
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

  it('handles basic push and pop operations', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 20));
    push(heap, createNode(3, 5)); // Smallest

    expect(peek(heap)).toEqual({id: 3, sortIndex: 5});
    expect(heap.length).toBe(3);

    expect(pop(heap)).toEqual({id: 3, sortIndex: 5});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 10});

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(peek(heap)).toEqual({id: 2, sortIndex: 20});

    expect(pop(heap)).toEqual({id: 2, sortIndex: 20});
    expect(peek(heap)).toBe(null);
    expect(heap.length).toBe(0);
  });

  it('handles ties with id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10));
    push(heap, createNode(0, 10)); // Smallest id

    expect(peek(heap)).toEqual({id: 0, sortIndex: 10});

    expect(pop(heap)).toEqual({id: 0, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
  });

  it('handles random operations', () => {
    const heap = [];
    const control = [];

    // Deterministic random for reproducibility if needed, but Math.random is fine for now
    for (let i = 0; i < 1000; i++) {
        const node = createNode(i, Math.floor(Math.random() * 10000));
        push(heap, node);
        control.push(node);
        // Sort control array to verify min element
        control.sort((a, b) => a.sortIndex - b.sortIndex || a.id - b.id);
        expect(peek(heap)).toEqual(control[0]);
    }

    while (heap.length > 0) {
        const expected = control.shift();
        const actual = pop(heap);
        expect(actual).toEqual(expected);
    }
  });
});
