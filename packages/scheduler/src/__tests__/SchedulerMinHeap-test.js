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
    const MinHeap = require('../SchedulerMinHeap');
    push = MinHeap.push;
    pop = MinHeap.pop;
    peek = MinHeap.peek;
  });

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  function compare(a, b) {
    const diff = a.sortIndex - b.sortIndex;
    return diff !== 0 ? diff : a.id - b.id;
  }

  function checkHeapProperty(heap) {
    for (let i = 0; i < heap.length; i++) {
      const leftIndex = (i + 1) * 2 - 1;
      const rightIndex = leftIndex + 1;

      if (leftIndex < heap.length) {
        expect(compare(heap[i], heap[leftIndex])).toBeLessThanOrEqual(0);
      }
      if (rightIndex < heap.length) {
        expect(compare(heap[i], heap[rightIndex])).toBeLessThanOrEqual(0);
      }
    }
  }

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('pushes and pops a single element', () => {
    const heap = [];
    const node = createNode(1, 1);
    push(heap, node);
    expect(heap).toHaveLength(1);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(heap).toHaveLength(0);
  });

  it('maintains heap property with multiple elements', () => {
    const heap = [];
    const nodes = [
      createNode(1, 10),
      createNode(2, 5),
      createNode(3, 20),
      createNode(4, 1),
      createNode(5, 15),
    ];

    nodes.forEach(node => {
        push(heap, node);
        checkHeapProperty(heap);
    });

    // Should come out in order: 4 (1), 2 (5), 1 (10), 5 (15), 3 (20)
    expect(pop(heap)).toBe(nodes[3]);
    checkHeapProperty(heap);
    expect(pop(heap)).toBe(nodes[1]);
    checkHeapProperty(heap);
    expect(pop(heap)).toBe(nodes[0]);
    checkHeapProperty(heap);
    expect(pop(heap)).toBe(nodes[4]);
    checkHeapProperty(heap);
    expect(pop(heap)).toBe(nodes[2]);
    checkHeapProperty(heap);
    expect(heap).toHaveLength(0);
  });

  it('handles duplicates (stable sort based on id)', () => {
    const heap = [];
    const n1 = createNode(1, 10);
    const n2 = createNode(2, 10);
    const n3 = createNode(3, 10);

    // Push in mixed order
    push(heap, n2);
    push(heap, n3);
    push(heap, n1);

    // Should pop in order of ID: n1, n2, n3
    expect(pop(heap)).toBe(n1);
    expect(pop(heap)).toBe(n2);
    expect(pop(heap)).toBe(n3);
  });

    it('handles many random elements', () => {
    const heap = [];
    const count = 1000;
    const nodes = [];
    for (let i = 0; i < count; i++) {
        const node = createNode(i, Math.floor(Math.random() * 1000));
        nodes.push(node);
        push(heap, node);
    }

    checkHeapProperty(heap);

    let prev = pop(heap);
    while (heap.length > 0) {
        const curr = pop(heap);
        expect(compare(prev, curr)).toBeLessThanOrEqual(0);
        prev = curr;
    }
  });
});
