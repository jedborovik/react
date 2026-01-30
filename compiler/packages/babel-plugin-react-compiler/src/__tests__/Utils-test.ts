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

  it('returns copy of single set', () => {
    const s1 = new Set([1, 2]);
    const res = Set_intersect([s1]);
    expect(res).not.toBe(s1);
    expect(res).toEqual(s1);
  });

  it('intersects two sets correctly', () => {
    const s1 = new Set([1, 2, 3]);
    const s2 = new Set([2, 3, 4]);
    expect(Set_intersect([s1, s2])).toEqual(new Set([2, 3]));
  });

  it('intersects multiple sets correctly', () => {
    const s1 = new Set([1, 2, 3, 4]);
    const s2 = new Set([2, 3, 4, 5]);
    const s3 = new Set([3, 4, 5, 6]);
    expect(Set_intersect([s1, s2, s3])).toEqual(new Set([3, 4]));
  });

  it('optimizes by using smallest set (functionality check)', () => {
    const small = new Set([1]);
    const huge = new Set(Array.from({length: 1000}, (_, i) => i));

    expect(Set_intersect([huge, small])).toEqual(new Set([1]));
    expect(Set_intersect([small, huge])).toEqual(new Set([1]));
  });
});
