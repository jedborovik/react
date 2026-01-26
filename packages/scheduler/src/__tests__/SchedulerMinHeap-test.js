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

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('pushes and pops a single node', () => {
    const heap = [];
    const node = createNode(1, 1);
    push(heap, node);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(heap).toHaveLength(0);
  });

  it('maintains min-heap property based on sortIndex', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 5);
    const n3 = createNode(3, 20);

    push(heap, n1);
    expect(peek(heap)).toBe(n1);

    push(heap, n2);
    expect(peek(heap)).toBe(n2); // n2 is smaller

    push(heap, n3);
    expect(peek(heap)).toBe(n2);

    expect(pop(heap)).toBe(n2);
    expect(peek(heap)).toBe(n1);

    expect(pop(heap)).toBe(n1);
    expect(peek(heap)).toBe(n3);

    expect(pop(heap)).toBe(n3);
    expect(heap).toHaveLength(0);
  });

  it('breaks ties with id', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 10);
    const n3 = createNode(3, 10);

    // Push in reverse order
    push(heap, n3);
    push(heap, n2);
    push(heap, n1);

    // Should pop in id order
    expect(pop(heap)).toBe(n1);
    expect(pop(heap)).toBe(n2);
    expect(pop(heap)).toBe(n3);
  });

  it('handles mixed operations', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 20);
    const n3 = createNode(3, 5);
    const n4 = createNode(4, 15);

    push(heap, n1); // [10]
    push(heap, n2); // [10, 20]
    push(heap, n3); // [5, 20, 10]
    expect(peek(heap)).toBe(n3);

    expect(pop(heap)).toBe(n3); // [10, 20]
    expect(peek(heap)).toBe(n1);

    push(heap, n4); // [10, 20, 15]
    expect(peek(heap)).toBe(n1);

    expect(pop(heap)).toBe(n1); // [15, 20]
    expect(pop(heap)).toBe(n4); // [20]
    expect(pop(heap)).toBe(n2); // []
  });

  it('sorts a random list correctly', () => {
    const heap = [];
    const input = [];
    const expected = [];
    const count = 100;

    for (let i = 0; i < count; i++) {
      const sortIndex = Math.floor(Math.random() * 1000);
      // Ensure unique IDs for stable sorting check
      const node = createNode(i, sortIndex);
      input.push(node);
      expected.push(node);
      push(heap, node);
    }

    // Sort expected array
    expected.sort((a, b) => {
      const diff = a.sortIndex - b.sortIndex;
      return diff !== 0 ? diff : a.id - b.id;
    });

    const result = [];
    while (heap.length > 0) {
      result.push(pop(heap));
    }

    expect(result).toEqual(expected);
  });
});
