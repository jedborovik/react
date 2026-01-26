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

  it('does not access index out of bounds', () => {
    const heap = [];
    // We want to detect if the code accesses heap[heap.length]

    const heapProxy = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string') {
          const index = Number(prop);
          if (!Number.isNaN(index)) {
             if (index >= target.length) {
               throw new Error(`Out of bounds access: ${index}`);
             }
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    const node1 = { sortIndex: 1, id: 1 };
    const node2 = { sortIndex: 2, id: 2 };
    const node3 = { sortIndex: 3, id: 3 };

    push(heapProxy, node1);
    push(heapProxy, node2);
    push(heapProxy, node3);

    expect(peek(heapProxy)).toBe(node1);

    // This should NOT trigger OOB access
    expect(() => pop(heapProxy)).not.toThrow();

    expect(peek(heapProxy)).toBe(node2);
  });
});
