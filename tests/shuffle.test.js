/**
 * shuffle.test.js — Verifying That Randomness Is Random
 *
 * We are testing a shuffle function. In a prize wheel app.
 * For fake excuses. This is the timeline we live in.
 *
 * Fun fact: proving that something is truly random is philosophically
 * impossible. But we can at least check that it doesn't return
 * the same array every time. Baby steps.
 */

import { describe, it, expect } from 'vitest';
import { shuffle, pickRandom } from '../src/shuffle.js';

describe('The Department of Randomness (shuffle)', () => {
  const testArray = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];

  it('should return an array of the same length because losing items is bad', () => {
    const result = shuffle(testArray);
    expect(result.length).toBe(testArray.length);
  });

  it('should contain all the same elements because this is a shuffle not a deletion', () => {
    const result = shuffle(testArray);
    expect(result.sort()).toEqual([...testArray].sort());
  });

  it('should NOT mutate the original array because we are civilized', () => {
    const original = [...testArray];
    shuffle(testArray);
    expect(testArray).toEqual(original);
  });

  it('should return a new array instance, not the same reference', () => {
    const result = shuffle(testArray);
    expect(result).not.toBe(testArray);
  });

  it('should handle an empty array without having a breakdown', () => {
    const result = shuffle([]);
    expect(result).toEqual([]);
  });

  it('should handle a single-element array (the loneliest shuffle)', () => {
    const result = shuffle(['only child']);
    expect(result).toEqual(['only child']);
  });

  it('should eventually produce a different order (statistically speaking)', () => {
    // Run it 50 times — if it NEVER changes order, something is very wrong
    // (or we've witnessed a 1-in-10^50 event, which is fine too)
    let sawDifferentOrder = false;
    for (let i = 0; i < 50; i++) {
      const result = shuffle(testArray);
      if (result.join(',') !== testArray.join(',')) {
        sawDifferentOrder = true;
        break;
      }
    }
    expect(sawDifferentOrder).toBe(true);
  });
});

describe('The Talent Scout (pickRandom)', () => {
  const bigArray = Array.from({ length: 100 }, (_, i) => `item-${i}`);

  it('should return the requested number of items', () => {
    const result = pickRandom(bigArray, 20);
    expect(result.length).toBe(20);
  });

  it('should return all unique items (no double-dipping)', () => {
    const result = pickRandom(bigArray, 20);
    const unique = new Set(result);
    expect(unique.size).toBe(20);
  });

  it('should not return more items than the source array has', () => {
    const smallArray = ['one', 'two', 'three'];
    const result = pickRandom(smallArray, 100);
    expect(result.length).toBe(3);
  });

  it('should return items that actually exist in the source array', () => {
    const result = pickRandom(bigArray, 10);
    for (const item of result) {
      expect(bigArray).toContain(item);
    }
  });

  it('should handle picking 0 items (the ultimate indecision)', () => {
    const result = pickRandom(bigArray, 0);
    expect(result).toEqual([]);
  });
});
