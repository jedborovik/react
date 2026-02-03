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

  it('handles a heap with one node', () => {
    const heap = [];
    const node = {id: 1, sortIndex: 1};
    push(heap, node);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(peek(heap)).toBe(null);
  });

  it('sorts nodes by sortIndex', () => {
    const heap = [];
    const node1 = {id: 1, sortIndex: 10};
    const node2 = {id: 2, sortIndex: 5};
    const node3 = {id: 3, sortIndex: 20};

    push(heap, node1);
    push(heap, node2);
    push(heap, node3);

    expect(pop(heap)).toBe(node2);
    expect(pop(heap)).toBe(node1);
    expect(pop(heap)).toBe(node3);
  });

  it('breaks ties by id', () => {
    const heap = [];
    const node1 = {id: 10, sortIndex: 10};
    const node2 = {id: 5, sortIndex: 10};
    const node3 = {id: 20, sortIndex: 10};

    push(heap, node1);
    push(heap, node2);
    push(heap, node3);

    expect(pop(heap)).toBe(node2);
    expect(pop(heap)).toBe(node1);
    expect(pop(heap)).toBe(node3);
  });

  it('handles a larger number of nodes', () => {
    const heap = [];
    const nodes = [];
    // Deterministic random seed would be better, but for now simple Math.random is fine
    // as we are sorting the verification array manually.
    for (let i = 0; i < 100; i++) {
        const node = {id: i, sortIndex: Math.floor(Math.random() * 1000)};
        nodes.push(node);
        push(heap, node);
    }

    nodes.sort((a, b) => {
        const diff = a.sortIndex - b.sortIndex;
        return diff !== 0 ? diff : a.id - b.id;
    });

    for (let i = 0; i < 100; i++) {
        expect(pop(heap)).toBe(nodes[i]);
    }
    expect(pop(heap)).toBe(null);
  });
});
