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

  it('handles an empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('pushes and pops a single element', () => {
    const heap = [];
    const node = createNode(1, 1);
    push(heap, node);
    expect(heap.length).toBe(1);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(heap.length).toBe(0);
  });

  it('orders elements by sortIndex', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 5);
    const n3 = createNode(3, 20);

    push(heap, n1);
    push(heap, n2);
    push(heap, n3);

    expect(peek(heap)).toBe(n2);

    expect(pop(heap)).toBe(n2);
    expect(pop(heap)).toBe(n1);
    expect(pop(heap)).toBe(n3);
    expect(pop(heap)).toBe(null);
  });

  it('breaks ties with id', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 10); // same sortIndex, higher id
    const n3 = createNode(0, 10); // same sortIndex, lower id

    push(heap, n1);
    push(heap, n2);
    push(heap, n3);

    expect(pop(heap)).toBe(n3); // lowest id
    expect(pop(heap)).toBe(n1); // middle id
    expect(pop(heap)).toBe(n2); // highest id
  });

  it('handles complex sequence of push and pop', () => {
    const heap = [];
    const nodes = [];
    for (let i = 0; i < 100; i++) {
      const node = createNode(i, Math.floor(Math.random() * 1000));
      nodes.push(node);
      push(heap, node);
    }

    // Sort nodes to know expected order
    nodes.sort((a, b) => {
      const diff = a.sortIndex - b.sortIndex;
      return diff !== 0 ? diff : a.id - b.id;
    });

    for (let i = 0; i < 100; i++) {
      expect(pop(heap)).toBe(nodes[i]);
    }
    expect(pop(heap)).toBe(null);
  });

  it('handles popping the last element correctly', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 20);
    push(heap, n1);
    push(heap, n2);
    expect(pop(heap)).toBe(n1);
    expect(pop(heap)).toBe(n2);
  });
});
