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

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('maintains the min-heap property', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 2));
    push(heap, createNode(3, 5));
    push(heap, createNode(4, 1));

    expect(peek(heap)).toEqual({id: 4, sortIndex: 1});
    expect(pop(heap)).toEqual({id: 4, sortIndex: 1});
    expect(peek(heap)).toEqual({id: 2, sortIndex: 2});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 2});
    expect(peek(heap)).toEqual({id: 3, sortIndex: 5});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 5});
    expect(peek(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(peek(heap)).toBe(null);
    expect(pop(heap)).toBe(null);
  });

  it('handles ties with task id', () => {
    const heap = [];
    push(heap, createNode(1, 10));
    push(heap, createNode(2, 10));
    push(heap, createNode(3, 10));

    expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 2, sortIndex: 10});
    expect(pop(heap)).toEqual({id: 3, sortIndex: 10});
  });

  it('handles mixed operations', () => {
      const heap = [];
      push(heap, createNode(1, 10));
      push(heap, createNode(2, 2));
      expect(pop(heap)).toEqual({id: 2, sortIndex: 2});
      push(heap, createNode(3, 5));
      expect(pop(heap)).toEqual({id: 3, sortIndex: 5});
      expect(pop(heap)).toEqual({id: 1, sortIndex: 10});
  });
});
