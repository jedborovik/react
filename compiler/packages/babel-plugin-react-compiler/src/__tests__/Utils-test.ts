/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('intersects multiple sets', () => {
    const a = new Set([1, 2, 3]);
    const b = new Set([2, 3, 4]);
    const c = new Set([3, 4, 5]);
    const result = Set_intersect([a, b, c]);
    expect(result.size).toBe(1);
    expect(result.has(3)).toBe(true);
  });

  test('returns empty set if one set is empty', () => {
    const a = new Set([1, 2, 3]);
    const b = new Set([]);
    const result = Set_intersect([a, b]);
    expect(result.size).toBe(0);
  });

  test('handles single set', () => {
    const a = new Set([1, 2, 3]);
    const result = Set_intersect([a]);
    expect(result).toEqual(a);
    expect(result).not.toBe(a); // Should return a new set
  });

  test('handles empty input', () => {
    const result = Set_intersect([]);
    expect(result.size).toBe(0);
  });
});
