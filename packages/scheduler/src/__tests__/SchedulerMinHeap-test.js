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

describe('SchedulerMinHeap', () => {
  let MinHeap;
  let push;
  let pop;
  let peek;

  beforeEach(() => {
    jest.resetModules();
    MinHeap = require('../SchedulerMinHeap');
    push = MinHeap.push;
    pop = MinHeap.pop;
    peek = MinHeap.peek;
  });

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('handles basic push and pop', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 5));
    push(heap, createNode(3, 20));

    expect(peek(heap)).toEqual({id: 2, sortIndex: 5});

    expect(pop(heap)).toEqual({id: 2, sortIndex: 5});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 10});

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(peek(heap)).toEqual({id: 3, sortIndex: 20});

    expect(pop(heap)).toEqual({id: 3, sortIndex: 20});
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('handles ties with id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10));
    push(heap, createNode(3, 10));

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 10});
  });

  it('handles many random insertions', () => {
    const heap = [];
    const nodes = [];
    const N = 1000;

    // Deterministic pseudo-random
    let seed = 123;
    function random() {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    }

    for (let i = 0; i < N; i++) {
      const sortIndex = Math.floor(random() * 10000);
      const id = i;
      const node = createNode(id, sortIndex);
      nodes.push(node);
      push(heap, node);
    }

    // Expected sort order: sortIndex asc, then id asc
    nodes.sort((a, b) => {
      const diff = a.sortIndex - b.sortIndex;
      return diff !== 0 ? diff : a.id - b.id;
    });

    for (let i = 0; i < N; i++) {
      expect(pop(heap)).toEqual(nodes[i]);
    }
    expect(pop(heap)).toBe(null);
  });
});
