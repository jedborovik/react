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

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('pushes and pops single element', () => {
    const heap = [];
    const node = {id: 1, sortIndex: 1};
    push(heap, node);
    expect(peek(heap)).toBe(node);
    expect(pop(heap)).toBe(node);
    expect(heap.length).toBe(0);
  });

  it('maintains min-heap property', () => {
    const heap = [];
    push(heap, {id: 1, sortIndex: 10});
    push(heap, {id: 2, sortIndex: 5}); // Smallest
    push(heap, {id: 3, sortIndex: 20});
    push(heap, {id: 4, sortIndex: 1}); // New smallest

    expect(peek(heap).id).toBe(4);

    expect(pop(heap).id).toBe(4);
    expect(pop(heap).id).toBe(2);
    expect(pop(heap).id).toBe(1);
    expect(pop(heap).id).toBe(3);
  });

  it('handles ties with task id', () => {
    const heap = [];
    push(heap, {id: 2, sortIndex: 10});
    push(heap, {id: 1, sortIndex: 10}); // Same sortIndex, smaller id

    expect(peek(heap).id).toBe(1);
    expect(pop(heap).id).toBe(1);
    expect(pop(heap).id).toBe(2);
  });

  it('handles large random sequence', () => {
    const heap = [];
    const input = [];
    for (let i = 0; i < 1000; i++) {
        const item = {id: i, sortIndex: Math.floor(Math.random() * 10000)};
        input.push(item);
        push(heap, item);
    }

    // Sort input to know expected order
    input.sort((a, b) => {
        const diff = a.sortIndex - b.sortIndex;
        return diff !== 0 ? diff : a.id - b.id;
    });

    for (let i = 0; i < 1000; i++) {
        const popped = pop(heap);
        expect(popped).toBe(input[i]);
    }
    expect(heap.length).toBe(0);
  });
});
