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

  it('handles basic push and pop interactions', () => {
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
    expect(pop(heap)).toBe(null);
  });

  it('handles ties with id', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
  });

  it('handles empty heap', () => {
    const heap = [];
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('maintains heap property with multiple elements', () => {
    const heap = [];
    const elements = [
      {sortIndex: 10, id: 1},
      {sortIndex: 5, id: 2},
      {sortIndex: 20, id: 3},
      {sortIndex: 1, id: 4},
      {sortIndex: 15, id: 5},
    ];
    elements.forEach(e => push(heap, e));

    expect(pop(heap)).toEqual({sortIndex: 1, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 5, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 10, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 15, id: 5});
    expect(pop(heap)).toEqual({sortIndex: 20, id: 3});
  });
});
