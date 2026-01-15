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

  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  it('avoids out-of-bounds access when popping', () => {
    const {push, pop} = SchedulerMinHeap;
    const heap = [];
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
            const index = parseInt(prop, 10);
            if (index >= target.length) {
                throw new Error(`Out of bounds access at index ${index}. Length is ${target.length}`);
            }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    const node1 = {id: 1, sortIndex: 1};
    const node2 = {id: 2, sortIndex: 2};
    const node3 = {id: 3, sortIndex: 3};

    push(proxyHeap, node1);
    push(proxyHeap, node2);
    push(proxyHeap, node3);

    // heap is [node1, node2, node3]
    // pop() should remove node1 and sift down.
    // Resulting heap should be [node2, node3] (or sorted differently but length 2)
    // When sifting down with length 2, it might access index 2.

    expect(() => pop(proxyHeap)).not.toThrow();
  });
});
