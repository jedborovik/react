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
  let heap;

  beforeEach(() => {
    jest.resetModules();
    MinHeap = require('../SchedulerMinHeap');
    heap = [];
  });

  function push(id, sortIndex) {
    MinHeap.push(heap, {id, sortIndex});
  }

  function pop() {
    return MinHeap.pop(heap);
  }

  function peek() {
    return MinHeap.peek(heap);
  }

  it('handles basic push and pop', () => {
    push(1, 10);
    push(2, 20);
    push(3, 30);

    expect(peek()).toEqual({id: 1, sortIndex: 10});
    expect(pop()).toEqual({id: 1, sortIndex: 10});
    expect(peek()).toEqual({id: 2, sortIndex: 20});
    expect(pop()).toEqual({id: 2, sortIndex: 20});
    expect(peek()).toEqual({id: 3, sortIndex: 30});
    expect(pop()).toEqual({id: 3, sortIndex: 30});
    expect(peek()).toBe(null);
  });

  it('handles out of order push', () => {
    push(3, 30);
    push(1, 10);
    push(2, 20);

    expect(pop()).toEqual({id: 1, sortIndex: 10});
    expect(pop()).toEqual({id: 2, sortIndex: 20});
    expect(pop()).toEqual({id: 3, sortIndex: 30});
  });

  it('handles equal sortIndex by using id', () => {
    push(3, 10);
    push(1, 10);
    push(2, 10);

    expect(pop()).toEqual({id: 1, sortIndex: 10});
    expect(pop()).toEqual({id: 2, sortIndex: 10});
    expect(pop()).toEqual({id: 3, sortIndex: 10});
  });

  it('handles mixed sortIndex and id', () => {
    push(3, 10);
    push(1, 20);
    push(2, 10);

    expect(pop()).toEqual({id: 2, sortIndex: 10});
    expect(pop()).toEqual({id: 3, sortIndex: 10});
    expect(pop()).toEqual({id: 1, sortIndex: 20});
  });
});
