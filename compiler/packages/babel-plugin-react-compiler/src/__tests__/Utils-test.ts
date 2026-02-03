/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('returns intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    const s3 = new Set([3, 4, 5]);

    const result = Set_intersect([s1, s2, s3]);
    expect(result.size).toBe(1);
    expect(result.has(3)).toBe(true);
  });

  test('returns empty set if one input is empty', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([]);
    const s3 = new Set([3, 4, 5]);

    const result = Set_intersect([s1, s2, s3]);
    expect(result.size).toBe(0);
  });

  test('returns intersection with different set sizes', () => {
    const s1 = new Set([1, 2, 3, 4, 5]);
    const s2 = new Set([1, 2]);
    const s3 = new Set([1, 2, 3]);

    const result = Set_intersect([s1, s2, s3]);
    expect(result.size).toBe(2);
    expect(result.has(1)).toBe(true);
    expect(result.has(2)).toBe(true);
  });

  test('handles no sets', () => {
      const result = Set_intersect([]);
      expect(result.size).toBe(0);
  });

  test('handles single set', () => {
      const s1 = new Set([1, 2]);
      const result = Set_intersect([s1]);
      expect(result).not.toBe(s1); // Should return a new set
      expect(result.size).toBe(2);
      expect(result.has(1)).toBe(true);
      expect(result.has(2)).toBe(true);
  });
});
