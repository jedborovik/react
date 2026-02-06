/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  it('should return empty set for empty input', () => {
    expect(Set_intersect([]).size).toBe(0);
  });

  it('should return the set itself for single input', () => {
    const s = new Set([1, 2]);
    const result = Set_intersect([s]);
    expect(result).toEqual(s);
    expect(result).not.toBe(s); // should be a new Set
  });

  it('should return intersection of two sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    const result = Set_intersect([s1, s2]);
    expect(result).toEqual(new Set([2, 3]));
  });

  it('should return intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 4, 5]);
    const s3 = new Set([3, 4, 5, 6]);
    const result = Set_intersect([s1, s2, s3]);
    expect(result).toEqual(new Set([3, 4]));
  });

  it('should handle disjoint sets', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([3, 4]);
    const result = Set_intersect([s1, s2]);
    expect(result.size).toBe(0);
  });

  it('should handle empty sets in input', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([]);
    const result = Set_intersect([s1, s2]);
    expect(result.size).toBe(0);
  });

  it('should optimize by iterating over smaller set (implicit test via correctness)', () => {
    const large = new Set(Array.from({length: 1000}, (_, i) => i));
    const small = new Set([500, 999, 10000]); // 10000 not in large
    const result = Set_intersect([large, small]);
    expect(result).toEqual(new Set([500, 999]));
  });
});
