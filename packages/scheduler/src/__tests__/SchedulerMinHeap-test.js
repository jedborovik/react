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

  it('avoids out-of-bounds access in siftDown', () => {
    // We need a custom array that tracks accesses
    const heap = [];
    let oobAccessCount = 0;

    // Proxy to trap get operations
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          // Check if we are accessing an index out of bounds
          // Note: accessing index == length is often done by push/pop implementation details in some engines,
          // but here we care about the manual access in siftDown `const right = heap[rightIndex]`.
          // `rightIndex` would be 2 when length is 2.
          if (index >= target.length) {
             oobAccessCount++;
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Add 3 items to get: [1, 2, 3]
    // We want the root to be smaller so it stays at 0.
    push(proxyHeap, {id: 1, sortIndex: 1});
    push(proxyHeap, {id: 2, sortIndex: 2});
    push(proxyHeap, {id: 3, sortIndex: 3});

    // Reset access count
    oobAccessCount = 0;

    // Pop the first item (id:1).
    // SchedulerMinHeap.pop does:
    // 1. first = heap[0]
    // 2. last = heap.pop() -> removes id:3. heap is now [1, 2]. returns id:3.
    // 3. if last !== first:
    //    heap[0] = last -> heap is now [3, 2]
    //    siftDown(heap, last, 0)

    // Inside siftDown(heap, node=3, i=0):
    // index = 0. length = 2. halfLength = 1.
    // while (index < halfLength) -> 0 < 1 -> true.
    //   leftIndex = 1.
    //   left = heap[1] -> 2.
    //   rightIndex = 2.
    //   right = heap[2] -> OOB access!

    pop(proxyHeap);

    expect(oobAccessCount).toBe(0);
  });
});
