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

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 1});
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 2});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 2, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('handles ties using task id', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
  });

  it('sifts down correctly when node has only a left child', () => {
    const heap = [];
    push(heap, {sortIndex: 10, id: 1});
    push(heap, {sortIndex: 20, id: 2});
    push(heap, {sortIndex: 30, id: 3});
    push(heap, {sortIndex: 40, id: 4});
    push(heap, {sortIndex: 50, id: 5});

    expect(heap.length).toBe(5);

    // Pop the root (10).
    const popped = pop(heap);
    expect(popped).toEqual({sortIndex: 10, id: 1});
    expect(heap.length).toBe(4);

    expect(heap[0]).toEqual({sortIndex: 20, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 20, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 30, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 40, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 50, id: 5});
    expect(pop(heap)).toBe(null);
  });
});
