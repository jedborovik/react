/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('returns intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 5]);
    const s3 = new Set([2, 4, 3]);

    // Intersection should be {2, 3}
    const result = Set_intersect([s1, s2, s3]);
    expect(result.size).toBe(2);
    expect(result.has(2)).toBe(true);
    expect(result.has(3)).toBe(true);
  });

  test('returns empty set if one set is empty', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([]);
    const result = Set_intersect([s1, s2]);
    expect(result.size).toBe(0);
  });

  test('returns empty set if input array is empty', () => {
    const result = Set_intersect([]);
    expect(result.size).toBe(0);
  });

  test('returns single set if only one set provided', () => {
    const s1 = new Set([1, 2]);
    const result = Set_intersect([s1]);
    expect(result).not.toBe(s1); // Should be a new set
    expect(result.size).toBe(2);
    expect(result.has(1)).toBe(true);
    expect(result.has(2)).toBe(true);
  });

  test('handles sets of different sizes correctly (correctness of optimization)', () => {
    // This test ensures that optimizing by iterating over the smallest set
    // still produces the correct result.
    const small = new Set([1]);
    const large = new Set(Array.from({length: 1000}, (_, i) => i));

    const result = Set_intersect([large, small]);
    expect(result.size).toBe(1);
    expect(result.has(1)).toBe(true);

    const result2 = Set_intersect([small, large]);
    expect(result2.size).toBe(1);
    expect(result2.has(1)).toBe(true);
  });
});
