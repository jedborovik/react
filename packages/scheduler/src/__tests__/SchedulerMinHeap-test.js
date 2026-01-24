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

  it('sorts tasks by sortIndex', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('sorts tasks by id when sortIndex is tied', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 1, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 1, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 1, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 3});
  });

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('handles random inputs correctly', () => {
     // Randomized test
     const heap = [];
     const tasks = [];
     for (let i = 0; i < 100; i++) {
        const task = {sortIndex: Math.floor(Math.random() * 100), id: i};
        tasks.push(task);
        push(heap, task);
     }

     // Expected sort order
     tasks.sort((a, b) => a.sortIndex - b.sortIndex || a.id - b.id);

     for (let i = 0; i < 100; i++) {
         const popped = pop(heap);
         expect(popped).toEqual(tasks[i]);
     }
     expect(pop(heap)).toBe(null);
  });
});
