/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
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

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('pushes and pops a single node', () => {
    const heap = [];
    const node = {sortIndex: 1, id: 1};
    push(heap, node);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(heap).toHaveLength(0);
  });

  it('maintains min-heap property with multiple nodes', () => {
    const heap = [];
    const nodes = [
      {sortIndex: 10, id: 1},
      {sortIndex: 5, id: 2},
      {sortIndex: 20, id: 3},
      {sortIndex: 1, id: 4},
    ];

    nodes.forEach(node => push(heap, node));

    expect(heap).toHaveLength(4);
    expect(peek(heap)).toBe(nodes[3]); // sortIndex 1

    const result = [];
    while (heap.length > 0) {
      result.push(pop(heap));
    }

    expect(result).toEqual([
      nodes[3], // 1
      nodes[1], // 5
      nodes[0], // 10
      nodes[2], // 20
    ]);
  });

  it('handles ties in sortIndex using id', () => {
    const heap = [];
    const nodes = [
      {sortIndex: 10, id: 2},
      {sortIndex: 10, id: 1},
    ];

    push(heap, nodes[0]);
    push(heap, nodes[1]);

    expect(pop(heap)).toBe(nodes[1]); // id 1
    expect(pop(heap)).toBe(nodes[0]); // id 2
  });

  it('correctly sorts a large number of random nodes', () => {
    const heap = [];
    const nodes = [];
    const N = 1000;
    for (let i = 0; i < N; i++) {
      const node = {
        sortIndex: Math.floor(Math.random() * 10000),
        id: i,
      };
      nodes.push(node);
      push(heap, node);
    }

    const sortedNodes = [...nodes].sort((a, b) => {
      const diff = a.sortIndex - b.sortIndex;
      return diff !== 0 ? diff : a.id - b.id;
    });

    const result = [];
    while (heap.length > 0) {
      result.push(pop(heap));
    }

    expect(result).toEqual(sortedNodes);
  });
});
