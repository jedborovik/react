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

  beforeEach(() => {
    jest.resetModules();
    MinHeap = require('../SchedulerMinHeap');
  });

  function createNode(id, sortIndex) {
    return {id, sortIndex};
  }

  it('maintains min-heap property', () => {
    const heap = [];
    MinHeap.push(heap, createNode(1, 10));
    MinHeap.push(heap, createNode(2, 2));
    MinHeap.push(heap, createNode(3, 5));
    MinHeap.push(heap, createNode(4, 12));
    MinHeap.push(heap, createNode(5, 1));

    expect(MinHeap.peek(heap)).toEqual({id: 5, sortIndex: 1});

    expect(MinHeap.pop(heap)).toEqual({id: 5, sortIndex: 1});
    expect(MinHeap.peek(heap)).toEqual({id: 2, sortIndex: 2});

    expect(MinHeap.pop(heap)).toEqual({id: 2, sortIndex: 2});
    expect(MinHeap.peek(heap)).toEqual({id: 3, sortIndex: 5});

    expect(MinHeap.pop(heap)).toEqual({id: 3, sortIndex: 5});
    expect(MinHeap.peek(heap)).toEqual({id: 1, sortIndex: 10});

    expect(MinHeap.pop(heap)).toEqual({id: 1, sortIndex: 10});
    expect(MinHeap.peek(heap)).toEqual({id: 4, sortIndex: 12});

    expect(MinHeap.pop(heap)).toEqual({id: 4, sortIndex: 12});
    expect(MinHeap.peek(heap)).toBe(null);
  });

  it('handles ties using id', () => {
    const heap = [];
    MinHeap.push(heap, createNode(1, 10));
    MinHeap.push(heap, createNode(2, 10));

    // id 1 should be first because it's smaller
    expect(MinHeap.peek(heap)).toEqual({id: 1, sortIndex: 10});

    MinHeap.pop(heap);
    expect(MinHeap.peek(heap)).toEqual({id: 2, sortIndex: 10});
  });

  it('handles empty heap', () => {
    const heap = [];
    expect(MinHeap.peek(heap)).toBe(null);
    expect(MinHeap.pop(heap)).toBe(null);
  });

  it('handles single element', () => {
    const heap = [];
    MinHeap.push(heap, createNode(1, 1));
    expect(MinHeap.peek(heap)).toEqual({id: 1, sortIndex: 1});
    expect(MinHeap.pop(heap)).toEqual({id: 1, sortIndex: 1});
    expect(MinHeap.peek(heap)).toBe(null);
  });
});
