/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  it('returns empty set for empty input', () => {
    expect(Set_intersect([])).toEqual(new Set());
  });

  it('returns the same set for single input', () => {
    const s = new Set([1, 2, 3]);
    expect(Set_intersect([s])).toEqual(s);
  });

  it('returns intersection of two sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set([2, 3]));
  });

  it('returns intersection of multiple sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 4, 5]);
    const s3 = new Set([3, 4, 5, 6]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([3, 4]));
  });

  it('returns empty set if no common elements', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set());
  });

  it('handles optimization case (smallest set first)', () => {
    // This is to verify correctness, optimization is internal
    const small = new Set([1]);
    const large = new Set(Array.from({length: 100}, (_, i) => i));
    expect(Set_intersect([large, small])).toEqual(new Set([1]));
  });
});
