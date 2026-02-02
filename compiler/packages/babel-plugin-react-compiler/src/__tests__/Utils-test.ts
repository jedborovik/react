/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Set_intersect} from '../Utils/utils';

describe('Set_intersect', () => {
  it('handles empty input', () => {
    expect(Set_intersect([])).toEqual(new Set());
  });

  it('handles single set', () => {
    const s = new Set([1, 2, 3]);
    expect(Set_intersect([s])).toEqual(new Set([1, 2, 3]));
  });

  it('handles empty sets in input', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([]);
    expect(Set_intersect([s1, s2])).toEqual(new Set());
  });

  it('intersects two sets', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set([2, 3]));
  });

  it('intersects multiple sets', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 4, 5]);
    const s3 = new Set([3, 4, 5, 6]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([3, 4]));
  });

  it('handles disjoint sets', () => {
    const s1 = new Set([1, 2]);
    const s2 = new Set([3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set());
  });
});
