/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 */

'use strict';

let SchedulerMinHeap;
let push;
let pop;
let peek;

describe('SchedulerMinHeap', () => {
  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
    peek = SchedulerMinHeap.peek;
  });

  it('avoids out-of-bounds access during siftDown', () => {
    const heap = [];
    const outOfBoundsAccesses = new Set();

    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          // Check if access is out of bounds
          if (index >= target.length) {
            outOfBoundsAccesses.add(index);
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    const nodeA = { id: 1, sortIndex: 1 };
    const nodeB = { id: 2, sortIndex: 2 };
    const nodeC = { id: 3, sortIndex: 3 };

    push(proxyHeap, nodeA);
    push(proxyHeap, nodeB);
    push(proxyHeap, nodeC);

    outOfBoundsAccesses.clear();

    // Trigger siftDown
    pop(proxyHeap);

    if (outOfBoundsAccesses.size > 0) {
      throw new Error(`Out of bounds access detected at indices: ${Array.from(outOfBoundsAccesses).join(', ')}`);
    }
  });
});
