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

  it('works with a basic scenario', () => {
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

  it('handles even length heap correctly (right child out of bounds)', () => {
    // This test aims to exercise the path where rightIndex == length.
    // We need a heap that, after pop, has even length (e.g., 4),
    // and the node sifting down swaps into a position where it has a left child but no right child.

    const heap = [];
    // We want final length to be 4. So start with 5 items.
    // Root (0) needs to be removed.
    // Last item (4) moves to 0.
    // It sifts down.
    // It needs to swap with left child (1) or right child (2).
    // Say it swaps with (1). Index becomes 1.
    // At index 1: left is 3, right is 4.
    // length is 4. right (4) is out of bounds.

    // 0: {sortIndex: 1} (Will be popped)
    // 1: {sortIndex: 2}
    // 2: {sortIndex: 3}
    // 3: {sortIndex: 4}
    // 4: {sortIndex: 5} (Will move to root)

    push(heap, {sortIndex: 1, id: 1});
    push(heap, {sortIndex: 2, id: 2});
    push(heap, {sortIndex: 3, id: 3});
    push(heap, {sortIndex: 4, id: 4});
    push(heap, {sortIndex: 5, id: 5}); // This one is large, will sift down from root.

    expect(heap.length).toBe(5);
    const popped = pop(heap);
    expect(popped).toEqual({sortIndex: 1, id: 1});

    // Now length is 4.
    // Root was replaced by {sortIndex: 5}.
    // It should swap with {sortIndex: 2} (index 1).
    // Then at index 1, it checks children.
    // Left (3) is {sortIndex: 4}. Right (4) is out of bounds.
    // {sortIndex: 5} > {sortIndex: 4}, so it should swap with left.

    expect(heap.length).toBe(4);
    // New root should be {sortIndex: 2}
    expect(peek(heap)).toEqual({sortIndex: 2, id: 2});

    // Validate integrity
    expect(pop(heap)).toEqual({sortIndex: 2, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 4, id: 4});
    expect(pop(heap)).toEqual({sortIndex: 5, id: 5});
  });
});
