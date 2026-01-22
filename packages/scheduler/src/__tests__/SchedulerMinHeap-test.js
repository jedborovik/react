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

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  it('should not access out-of-bounds index during pop', () => {
    const {push, pop} = SchedulerMinHeap;
    const heap = [];

    // We use a Proxy to intercept array accesses
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
             throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Add enough items to trigger siftDown
    // We need at least 3 items to have left/right children.
    // 0 -> 1, 2
    push(proxyHeap, {sortIndex: 1, id: 1});
    push(proxyHeap, {sortIndex: 2, id: 2});
    push(proxyHeap, {sortIndex: 3, id: 3});

    // Popping the first item will move the last item (id:3) to 0, and then siftDown.
    // Length becomes 2.
    // index=0. leftIndex=1 (id:2). rightIndex=2.
    // rightIndex (2) == length (2).
    // The current implementation accesses heap[2] which is OOB.

    expect(() => pop(proxyHeap)).not.toThrow();
  });
});
