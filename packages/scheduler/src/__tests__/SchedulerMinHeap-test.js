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

  it('avoids accessing out-of-bounds indices', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(heap.length).toBe(3);

    let accessLog = [];
    const proxyHeap = new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          accessLog.push(`GET:${prop}`);
        }
        return Reflect.get(target, prop, receiver);
      },
      set(target, prop, value, receiver) {
         if (typeof prop === 'string' && !isNaN(prop)) {
          accessLog.push(`SET:${prop}`);
        }
        return Reflect.set(target, prop, value, receiver);
      }
    });

    // Clear log
    accessLog = [];

    // pop() calls:
    // 1. heap.pop() -> accesses index 2 (GET:2)
    // 2. heap[0] = last -> accesses index 0 (SET:0)
    // 3. siftDown -> accesses indices
    pop(proxyHeap);

    // We want to find if GET:2 happened AFTER SET:0
    const setIndex = accessLog.indexOf('SET:0');
    expect(setIndex).toBeGreaterThan(-1);

    const afterSetLog = accessLog.slice(setIndex + 1);

    // Check if GET:2 is in the log AFTER SET:0
    const accessedOutOfBounds = afterSetLog.includes('GET:2');

    expect(accessedOutOfBounds).toBe(false);
  });
});
