/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('returns empty set when no sets are provided', () => {
    expect(Set_intersect([]).size).toBe(0);
  });

  test('returns a copy of the single set provided', () => {
    const s = new Set([1, 2, 3]);
    const result = Set_intersect([s]);
    expect(result).not.toBe(s); // Should return a new Set
    expect(result).toEqual(s);
  });

  test('returns intersection of two sets', () => {
    const a = new Set([1, 2, 3, 4]);
    const b = new Set([3, 4, 5, 6]);
    expect(Set_intersect([a, b])).toEqual(new Set([3, 4]));
  });

  test('returns intersection of multiple sets', () => {
    const a = new Set([1, 2, 3, 4]);
    const b = new Set([3, 4, 5, 6]);
    const c = new Set([3, 4, 7, 8]);
    expect(Set_intersect([a, b, c])).toEqual(new Set([3, 4]));
  });

  test('returns empty set if one of the sets is empty', () => {
    const a = new Set([1, 2]);
    const b = new Set();
    expect(Set_intersect([a, b])).toEqual(new Set());
  });

  test('returns empty set if intersection is empty', () => {
    const a = new Set([1, 2]);
    const b = new Set([3, 4]);
    expect(Set_intersect([a, b])).toEqual(new Set());
  });

  test('works when smallest set is not first', () => {
    const a = new Set([1, 2, 3, 4, 5]);
    const b = new Set([1, 2]);
    const c = new Set([1, 2, 3]);
    expect(Set_intersect([a, b, c])).toEqual(new Set([1, 2]));
  });
});
