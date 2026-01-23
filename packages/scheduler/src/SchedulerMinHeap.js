/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 */

type Heap<T: Node> = Array<T>;
type Node = {
  id: number,
  sortIndex: number,
  ...
};

export function push<T: Node>(heap: Heap<T>, node: T): void {
  const index = heap.length;
  heap.push(node);
  siftUp(heap, node, index);
}

export function peek<T: Node>(heap: Heap<T>): T | null {
  return heap.length === 0 ? null : heap[0];
}

export function pop<T: Node>(heap: Heap<T>): T | null {
  if (heap.length === 0) {
    return null;
  }
  const first = heap[0];
  const last = heap.pop();
  if (last !== first) {
    // Optimization: "Hole Sinking" / "Floyd's Heap Construction"
    // Instead of swapping the last element down, we sink the hole to the bottom
    // and then sift up the last element. This reduces the number of comparisons
    // from 2*logN to ~1*logN.
    let index = 0;
    const length = heap.length;
    const halfLength = length >>> 1;

    while (index < halfLength) {
      const leftIndex = (index + 1) * 2 - 1;
      const left = heap[leftIndex];
      const rightIndex = leftIndex + 1;

      // If the left or right node is smaller, swap with the smaller of those.
      // But here we only move the smaller child UP into the hole.
      // We also guard against out-of-bounds access for the right child.
      if (rightIndex < length) {
        const right = heap[rightIndex];
        if (compare(left, right) < 0) {
           // left is smaller
           // $FlowFixMe[incompatible-type]
           heap[index] = left;
           index = leftIndex;
        } else {
           // right is smaller
           // $FlowFixMe[incompatible-type]
           heap[index] = right;
           index = rightIndex;
        }
      } else {
         // Only left child exists
         // $FlowFixMe[incompatible-type]
         heap[index] = left;
         index = leftIndex;
      }
    }

    // Place the last element in the hole
    // $FlowFixMe[incompatible-type]
    heap[index] = last;
    // $FlowFixMe[incompatible-call]
    siftUp(heap, last, index);
  }
  return first;
}

function siftUp<T: Node>(heap: Heap<T>, node: T, i: number): void {
  let index = i;
  while (index > 0) {
    const parentIndex = (index - 1) >>> 1;
    const parent = heap[parentIndex];
    if (compare(parent, node) > 0) {
      // The parent is larger. Swap positions.
      heap[parentIndex] = node;
      heap[index] = parent;
      index = parentIndex;
    } else {
      // The parent is smaller. Exit.
      return;
    }
  }
}

function compare(a: Node, b: Node) {
  // Compare sort index first, then task id.
  const diff = a.sortIndex - b.sortIndex;
  return diff !== 0 ? diff : a.id - b.id;
}
