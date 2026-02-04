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

  it('returns a copy of the single set', () => {
    const s1 = new Set([1, 2]);
    const res = Set_intersect([s1]);
    expect(res).not.toBe(s1);
    expect(res).toEqual(s1);
  });

  it('intersects two sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set([2, 3]));
  });

  it('intersects three sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 4, 5]);
    const s3 = new Set([3, 4, 5, 6]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([3, 4]));
  });

  it('intersects where first set is not the smallest', () => {
    // This tests the optimization: it should pick s2 (size 2) to iterate.
    const s1 = new Set([1, 2, 3, 4, 5]);
    const s2 = new Set([2, 3]);
    const s3 = new Set([2, 3, 4]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([2, 3]));
  });

  it('intersects disjoint sets', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([3, 4]);
    expect(Set_intersect([s1, s2]).size).toBe(0);
  });
});
