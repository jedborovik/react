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
    return {
      id,
      sortIndex,
    };
  }

  it('handles small heaps correctly', () => {
    const heap = [];
    push(heap, createNode(1, 1)); // Heap: [1]
    expect(peek(heap).id).toBe(1);

    push(heap, createNode(2, 2)); // Heap: [1, 2]
    expect(peek(heap).id).toBe(1);

    push(heap, createNode(3, 3)); // Heap: [1, 2, 3]
    expect(peek(heap).id).toBe(1);

    expect(pop(heap).id).toBe(1); // Heap: [2, 3] or [3, 2] depending on implementation
    expect(peek(heap).id).toBe(2);

    expect(pop(heap).id).toBe(2); // Heap: [3]
    expect(peek(heap).id).toBe(3);

    expect(pop(heap).id).toBe(3); // Heap: []
    expect(peek(heap)).toBe(null);
  });

  it('handles sorting correctly with duplicate sortIndex', () => {
    const heap = [];
    push(heap, createNode(2, 10));
    push(heap, createNode(1, 10));
    push(heap, createNode(3, 10));

    expect(pop(heap).id).toBe(1);
    expect(pop(heap).id).toBe(2);
    expect(pop(heap).id).toBe(3);
  });

  it('handles edge case where right child does not exist during siftDown', () => {
    const heap = [];
    // We want to create a situation where we pop and siftDown happens
    // with a left child but no right child.
    // 3 nodes: index 0 (root), index 1 (left), index 2 (right).
    // Pop removes root, moves index 2 to root, then sifts down.
    // Index 0 now has left child at 1. If heap size is 2 (indices 0, 1), there is no right child (index 2).

    push(heap, createNode(1, 1));
    push(heap, createNode(2, 2));
    push(heap, createNode(3, 3));

    // Heap: [1, 2, 3]
    // Pop 1. Last (3) moves to 0. Heap: [3, 2].
    // siftDown(heap, 3, 0).
    // index=0. leftIndex=1. rightIndex=2. length=2.
    // left=heap[1] (Node 2). right=heap[2] (undefined).
    // This is where the potential issue lies if we access heap[2] unconditionally.

    expect(pop(heap).id).toBe(1);

    // After pop, root should be 2.
    expect(peek(heap).id).toBe(2);
    expect(heap.length).toBe(2);

    expect(pop(heap).id).toBe(2);
    expect(pop(heap).id).toBe(3);
  });

  it('handles large random heaps', () => {
      const heap = [];
      const count = 100;
      const nodes = [];
      for (let i = 0; i < count; i++) {
          const node = createNode(i, Math.floor(Math.random() * 1000));
          nodes.push(node);
          push(heap, node);
      }

      nodes.sort((a, b) => {
          const diff = a.sortIndex - b.sortIndex;
          return diff !== 0 ? diff : a.id - b.id;
      });

      for (let i = 0; i < count; i++) {
          expect(pop(heap)).toEqual(nodes[i]);
      }
  });
});
