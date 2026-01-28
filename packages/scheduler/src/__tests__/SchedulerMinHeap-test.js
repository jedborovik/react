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

  it('breaks ties with id', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 1, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
  });

  it('handles mixed operations', () => {
    const heap = [];
    push(heap, {sortIndex: 5, id: 1});
    push(heap, {sortIndex: 3, id: 2});
    push(heap, {sortIndex: 10, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 3, id: 2});

    push(heap, {sortIndex: 1, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 5, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 10, id: 3});
  });

  it('handles large number of items', () => {
    const heap = [];
    const count = 1000;
    for (let i = 0; i < count; i++) {
      push(heap, {sortIndex: count - i, id: i});
    }

    let lastSortIndex = 0;
    for (let i = 0; i < count; i++) {
      const item = pop(heap);
      expect(item).not.toBeNull();
      expect(item.sortIndex).toBeGreaterThanOrEqual(lastSortIndex);
      lastSortIndex = item.sortIndex;
    }
    expect(pop(heap)).toBeNull();
  });
});
