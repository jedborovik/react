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

  beforeEach(() => {
    jest.resetModules();
    SchedulerMinHeap = require('../SchedulerMinHeap');
  });

  it('works correctly with basic operations', () => {
    const {push, pop, peek} = SchedulerMinHeap;
    const heap = [];

    push(heap, {sortIndex: 10, id: 1});
    push(heap, {sortIndex: 5, id: 2});
    push(heap, {sortIndex: 20, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 5, id: 2});
    expect(heap.length).toBe(3);

    expect(pop(heap)).toEqual({sortIndex: 5, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 10, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 10, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 20, id: 3});

    expect(pop(heap)).toEqual({sortIndex: 20, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('does not access index out of bounds in siftDown', () => {
    const {push, pop} = SchedulerMinHeap;

    const realHeap = [];
    const heap = new Proxy(realHeap, {
      get(target, prop, receiver) {
        const index = Number(prop);
        // Check if it is an integer index
        if (Number.isInteger(index)) {
             if (index >= target.length) {
                 throw new Error(`Accessing index ${index} out of bounds (length ${target.length})`);
             }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    // We want to trigger the case where siftDown continues to a node that has a left child but no right child.
    // And ensure it doesn't try to access the right child index.

    // Construct a heap:
    //      1
    //    /   \
    //   2     3
    //  /
    // 4
    // Length is 4. indices: 0, 1, 2, 3.
    // index 1 has left child at 3. Right child would be 4 (out of bounds).

    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});
    push(heap, {sortIndex: 4, id: 4});

    // Verify structure implies 1 is at top.
    // internal array: [1, 2, 3, 4] (roughly, depending on push order)
    // actually push(1) -> [1]
    // push(2) -> [1, 2] (2 > 1, ok)
    // push(3) -> [1, 2, 3] (3 > 1, ok)
    // push(4) -> [1, 2, 3, 4] (parent of 4 (idx 3) is 2 (idx 1). 4 > 2 ok)
    // So heap is [1, 2, 3, 4].

    // Now pop().
    // 1 is removed. 4 is moved to root.
    // Heap becomes [4, 2, 3] (conceptually) but length is 3.
    // Wait, pop moves last to first.
    // last was 4 (at index 3).
    // Heap becomes [4, 2, 3] length 3.
    // siftDown(heap, node=4, i=0).
    // length=3. halfLength=1.
    // loop while index < 1.
    // 1. index=0. left=1. right=2.
    //    left=2. right=3.
    //    4 > 2. swap with 2.
    //    index becomes 1.
    // loop while 1 < 1 -> False. Stops.

    // This example didn't trigger it because length became 3.
    // We need length to be even during siftDown loop.

    // Let's try 5 elements initially.
    // [1, 2, 3, 4, 5]
    // pop() -> remove 1. move 5 to 0. length=4.
    // Heap: [5, 2, 3, 4].
    // siftDown(heap, 5, 0). length=4. halfLength=2.
    // loop while index < 2.
    // 1. index=0. left=1 (val 2). right=2 (val 3).
    //    5 > 2. Swap with 2.
    //    index=1.
    // 2. index=1. left=3 (val 4). right=4 (OUT OF BOUNDS).
    //    Here it currently accesses heap[4].
    //    This should throw!

    push(heap, {sortIndex: 5, id: 5});

    // Expect pop to cause the out of bounds access
    expect(() => pop(heap)).not.toThrow();
  });
});
