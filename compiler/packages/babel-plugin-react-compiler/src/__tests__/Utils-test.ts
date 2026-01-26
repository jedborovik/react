/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  it('returns empty set for empty input', () => {
    expect(Set_intersect([]).size).toBe(0);
  });

  it('returns empty set if any set is empty', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set();
    expect(Set_intersect([s1, s2]).size).toBe(0);
  });

  it('returns intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 5]);
    const s3 = new Set([2, 3, 4]);
    const result = Set_intersect([s1, s2, s3]);
    expect(result.size).toBe(2);
    expect(result.has(2)).toBe(true);
    expect(result.has(3)).toBe(true);
  });

  it('optimizes by iterating smallest set (logic check)', () => {
    // We can't easily check implementation details (iteration order) without mocks/spies on Set iterator.
    // But we can check correctness with various sizes.
    const large = new Set(Array.from({length: 1000}, (_, i) => i));
    const small = new Set([500, 9999]); // 9999 not in large

    const result = Set_intersect([large, small]);
    expect(result.size).toBe(1);
    expect(result.has(500)).toBe(true);
  });

  it('handles disjoint sets', () => {
     const s1 = new Set([1, 2]);
     const s2 = new Set([3, 4]);
     const result = Set_intersect([s1, s2]);
     expect(result.size).toBe(0);
  });
});
