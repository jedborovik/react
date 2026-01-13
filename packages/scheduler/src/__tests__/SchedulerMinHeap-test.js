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
  let Heap;

  beforeEach(() => {
    jest.resetModules();
    Heap = require('../SchedulerMinHeap');
  });

  it('can push and pop nodes in correct order', () => {
    const heap = [];
    Heap.push(heap, {sortIndex: 2, id: 1});
    Heap.push(heap, {sortIndex: 1, id: 2});
    Heap.push(heap, {sortIndex: 3, id: 3});

    expect(Heap.peek(heap)).toEqual({sortIndex: 1, id: 2});
    expect(Heap.pop(heap)).toEqual({sortIndex: 1, id: 2});
    expect(Heap.peek(heap)).toEqual({sortIndex: 2, id: 1});
    expect(Heap.pop(heap)).toEqual({sortIndex: 2, id: 1});
    expect(Heap.peek(heap)).toEqual({sortIndex: 3, id: 3});
    expect(Heap.pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(Heap.peek(heap)).toBe(null);
  });
});
