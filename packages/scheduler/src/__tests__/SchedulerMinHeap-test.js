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

  it('should maintain the heap property', () => {
    const heap = [];
    push(heap, {sortIndex: 10, id: 1});
    push(heap, {sortIndex: 5, id: 2});
    push(heap, {sortIndex: 20, id: 3});
    push(heap, {sortIndex: 1, id: 4});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 4});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 4});
    expect(peek(heap)).toEqual({sortIndex: 5, id: 2});

    expect(pop(heap)).toEqual({sortIndex: 5, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 10, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 10, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 20, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 20, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('should handle tasks with same sortIndex by id', () => {
    const heap = [];
    push(heap, {sortIndex: 10, id: 2});
    push(heap, {sortIndex: 10, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 10, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 10, id: 2});
  });

  it('should handle larger random inputs', () => {
     const heap = [];
     const input = [];
     for(let i=0; i<100; i++) {
        const item = {sortIndex: Math.floor(Math.random() * 1000), id: i};
        input.push(item);
        push(heap, item);
     }

     const sortedInput = [...input].sort((a, b) => {
         const diff = a.sortIndex - b.sortIndex;
         return diff !== 0 ? diff : a.id - b.id;
     });

     const actual = [];
     while(peek(heap) !== null) {
         actual.push(pop(heap));
     }

     expect(actual).toEqual(sortedInput);
  });
});
