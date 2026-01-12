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

  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
  });

  it('avoids out-of-bounds access on siftDown', () => {
    // We want to verify that when siftDown runs, it does not access heap[length]
    // even if it's undefined.
    // We can use a Proxy to detect this.

    const items = [];
    const heap = new Proxy(items, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
            throw new Error(`Out of bounds access at index ${index}`);
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    const node1 = {id: 1, sortIndex: 1};
    const node2 = {id: 2, sortIndex: 2};
    const node3 = {id: 3, sortIndex: 3};

    push(heap, node1);
    push(heap, node2);
    push(heap, node3);

    // Initial state: [node1, node2, node3] (sorted by sortIndex)
    // heap.length = 3.

    // pop() removes index 0 (node1).
    // It takes last item (node3) and puts it at index 0.
    // heap becomes [node3, node2]. Length 2.
    // siftDown(heap, node3, 0) is called.
    // Inside siftDown:
    // index = 0. length = 2. halfLength = 1.
    // Loop condition: index < halfLength (0 < 1) -> True.
    // leftIndex = (0 + 1) * 2 - 1 = 1.
    // rightIndex = 1 + 1 = 2.

    // Current implementation accesses heap[rightIndex] i.e. heap[2].
    // Since length is 2, index 2 is out of bounds.
    // The proxy should throw.

    expect(() => pop(heap)).not.toThrow();
  });
});
