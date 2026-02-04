/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @emails react-core
 * @jest-environment node
 */

'use strict';

describe('SchedulerMinHeap', () => {
  let push;
  let pop;
  let peek;

  beforeEach(() => {
    jest.resetModules();
    const SchedulerMinHeap = require('../SchedulerMinHeap');
    push = SchedulerMinHeap.push;
    pop = SchedulerMinHeap.pop;
    peek = SchedulerMinHeap.peek;
  });

  it('handles basic heap operations', () => {
    const heap = [];
    push(heap, {sortIndex: 2, id: 1});
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 3, id: 3});

    expect(peek(heap)).toEqual({sortIndex: 1, id: 2});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
    expect(peek(heap)).toEqual({sortIndex: 2, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 2, id: 1});
    expect(peek(heap)).toEqual({sortIndex: 3, id: 3});
    expect(pop(heap)).toEqual({sortIndex: 3, id: 3});
    expect(peek(heap)).toBe(null);
  });

  it('handles ties with id', () => {
    const heap = [];
    push(heap, {sortIndex: 1, id: 2});
    push(heap, {sortIndex: 1, id: 1});

    expect(pop(heap)).toEqual({sortIndex: 1, id: 1});
    expect(pop(heap)).toEqual({sortIndex: 1, id: 2});
  });

  it('is resilient to random operations', () => {
    const heap = [];
    const control = [];
    const iterations = 1000;

    for (let i = 0; i < iterations; i++) {
        const op = Math.random() < 0.5 ? 'push' : 'pop';
        if (op === 'push') {
            const node = {sortIndex: Math.floor(Math.random() * 100), id: i};
            push(heap, node);
            control.push(node);
            control.sort((a, b) => a.sortIndex - b.sortIndex || a.id - b.id);
        } else {
            const expected = control.shift() || null;
            const actual = pop(heap);
            expect(actual).toEqual(expected);
        }

        const expectedTop = control[0] || null;
        const actualTop = peek(heap);
        expect(actualTop).toEqual(expectedTop);
        expect(heap.length).toBe(control.length);
    }
  });
});
