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

  it('does not access out of bounds when sifting down', () => {
    // Create a heap with 3 items.
    // [0, 1, 2]
    // After pop, it becomes [2, 1] (length 2).
    // root is 2. left child is 1 (index 1). right child index is 2 (out of bounds).

    const heap = [];
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string') {
          const index = Number(prop);
          if (!isNaN(index)) {
             if (index >= target.length) {
               throw new Error(`Out of bounds access: ${index}, length is ${target.length}`);
             }
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // Helper to add nodes
    function add(sortIndex) {
      const node = {id: sortIndex, sortIndex};
      push(proxyHeap, node);
    }

    add(1);
    add(2);
    add(3);

    expect(proxyHeap.length).toBe(3);

    // This should not throw
    pop(proxyHeap);
  });
});
