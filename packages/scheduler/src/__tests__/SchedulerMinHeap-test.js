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

  test('does not access out-of-bounds index in siftDown', () => {
    const heap = [];
    // Wrap heap in a Proxy to detect out-of-bounds access
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string') {
          const index = Number(prop);
          if (!isNaN(index)) {
             if (index >= target.length) {
               throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
             }
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    // Add 3 nodes
    push(proxyHeap, {sortIndex: 1, id: 1});
    push(proxyHeap, {sortIndex: 2, id: 2});
    push(proxyHeap, {sortIndex: 3, id: 3});

    // Heap should be [Node1, Node2, Node3]
    // Length is 3.

    // Pop the first element.
    // Logic:
    // 1. last = heap.pop() -> Node3. heap length becomes 2.
    // 2. heap[0] = last -> heap[0] = Node3.
    // 3. siftDown(heap, Node3, 0).
    // siftDown:
    // index = 0. length = 2. halfLength = 1.
    // Loop: index (0) < halfLength (1). True.
    // leftIndex = 1. left = heap[1] (Node2).
    // rightIndex = 2. right = heap[2].
    // heap[2] is OOB! Proxy should throw.

    pop(proxyHeap);
  });
});
