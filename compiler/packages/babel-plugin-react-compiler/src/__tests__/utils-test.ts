/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('intersects two sets', () => {
    const a = new Set([1, 2, 3]);
    const b = new Set([2, 3, 4]);
    const result = Set_intersect([a, b]);
    expect(result.size).toBe(2);
    expect(result.has(2)).toBe(true);
    expect(result.has(3)).toBe(true);
  });

  test('intersects multiple sets', () => {
    const a = new Set([1, 2, 3, 4]);
    const b = new Set([2, 3, 4, 5]);
    const c = new Set([3, 4, 5, 6]);
    const result = Set_intersect([a, b, c]);
    expect(result.size).toBe(2);
    expect(result.has(3)).toBe(true);
    expect(result.has(4)).toBe(true);
  });

  test('returns empty set if no intersection', () => {
    const a = new Set([1, 2]);
    const b = new Set([3, 4]);
    const result = Set_intersect([a, b]);
    expect(result.size).toBe(0);
  });

  test('returns empty set if one set is empty', () => {
    const a = new Set([1, 2]);
    const b = new Set([]);
    const result = Set_intersect([a, b]);
    expect(result.size).toBe(0);
  });

  test('handles single set', () => {
    const a = new Set([1]);
    const result = Set_intersect([a]);
    expect(result.has(1)).toBe(true);
    expect(result.size).toBe(1);
    expect(result).not.toBe(a); // Should return a new Set
  });

  test('handles empty input', () => {
     const result = Set_intersect([]);
     expect(result.size).toBe(0);
  });
});
