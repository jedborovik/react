/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  test('returns empty set for empty input', () => {
    expect(Set_intersect([])).toEqual(new Set());
  });

  test('returns empty set if one of sets is empty', () => {
    expect(Set_intersect([new Set([1]), new Set()])).toEqual(new Set());
    expect(Set_intersect([new Set(), new Set([1])])).toEqual(new Set());
  });

  test('returns the set itself if only one set provided', () => {
    expect(Set_intersect([new Set([1, 2])])).toEqual(new Set([1, 2]));
  });

  test('calculates intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    const s3 = new Set([3, 4, 5]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([3]));
  });

  test('calculates intersection correctly when sizes vary', () => {
    const huge = new Set(Array.from({length: 1000}, (_, i) => i));
    const small = new Set([500, 999, 1001]);

    // Intersection should be [500, 999]
    const result = Set_intersect([huge, small]);
    expect(result.size).toBe(2);
    expect(result.has(500)).toBe(true);
    expect(result.has(999)).toBe(true);
    expect(result.has(1001)).toBe(false);
  });
});
