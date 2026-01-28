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

  function createHeap(initialItems = []) {
    const heap = initialItems.slice();
    return new Proxy(heap, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
             throw new Error(`Out of bounds access: index ${index}, length ${target.length}`);
          }
        }
        return Reflect.get(target, prop, receiver);
      },
    });
  }

  it('should not access out-of-bounds index on pop', () => {
    const heap = createHeap();
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    // This should not throw if optimized
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(pop(heap)).toBe(null);
  });

   it('should maintain heap invariant', () => {
     const heap = [];
     push(heap, {sortIndex: 10, id: 1});
     push(heap, {sortIndex: 5, id: 2});
     push(heap, {sortIndex: 1, id: 3});
     push(heap, {sortIndex: 3, id: 4});
     push(heap, {sortIndex: 7, id: 5});

     expect(peek(heap)).toEqual({sortIndex: 1, id: 3});
     expect(pop(heap)).toEqual({sortIndex: 1, id: 3});
     expect(peek(heap)).toEqual({sortIndex: 3, id: 4});
     expect(pop(heap)).toEqual({sortIndex: 3, id: 4});
     expect(pop(heap)).toEqual({sortIndex: 5, id: 2});
     expect(pop(heap)).toEqual({sortIndex: 7, id: 5});
     expect(pop(heap)).toEqual({sortIndex: 10, id: 1});
   });
});
