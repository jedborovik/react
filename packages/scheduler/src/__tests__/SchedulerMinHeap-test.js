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

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('does not access out-of-bounds indices during siftDown', () => {
    const heap = [];
    // Proxy to detect OOB access
    const proxyHeap = new Proxy(heap, {
      get(target, prop) {
        if (typeof prop === 'string' && !isNaN(prop)) {
          const index = parseInt(prop, 10);
          if (index >= target.length) {
            throw new Error(`Out of bounds access: ${index} (length: ${target.length})`);
          }
        }
        return Reflect.get(target, prop);
      },
    });

    // Scenario:
    // We want to trigger a case where the node has a left child but no right child,
    // and the code checks the right child anyway.
    // Heap state before pop: [1, 2, 3] (length 3)
    // Left child of 1 is 2 (idx 1). Right child is 3 (idx 2).
    // Pop removes 1. Moves 3 to root.
    // Heap state: [3, 2]. Length 2.
    // siftDown for 3 at index 0.
    // Left child index: 1. (Value 2).
    // Right child index: 2. (OOB).
    // The code `compare(left, node) < 0` (2 < 3) is true.
    // It enters the `if`.
    // It checks `if (rightIndex < length && compare(right, left) < 0)`.
    // BUT before that, it did `const right = heap[rightIndex]`.
    // So `heap[2]` is accessed.

    push(proxyHeap, {sortIndex: 1, id: 1});
    push(proxyHeap, {sortIndex: 2, id: 2});
    push(proxyHeap, {sortIndex: 3, id: 3});

    // This should fail with the current implementation
    expect(() => pop(proxyHeap)).not.toThrow();
  });
});
