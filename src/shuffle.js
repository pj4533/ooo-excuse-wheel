/**
 * shuffle.js — The Department of Randomness
 *
 * Implements the Fisher-Yates shuffle algorithm, which is dramatically
 * overqualified for the task of randomizing fake excuses. It was originally
 * designed for statistics. Now it's being used to decide whether you're
 * "abducted by aliens" or "in a heated debate about hot dogs."
 *
 * We are so sorry, Ronald Fisher. And Frank Yates. You deserved better.
 */

/**
 * Performs a Fisher-Yates shuffle on an array.
 * Does NOT mutate the original array because we have standards.
 * (The bar is low, but it exists.)
 *
 * @param {any[]} arr - The array to shuffle. We don't judge what's in it.
 * @returns {any[]} A new array with the same elements in a totally different
 *                  (and probably worse) order.
 */
export function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Picks a random subset of items from an array.
 * Like picking teams in gym class, but nobody gets their feelings hurt
 * because these are strings and strings don't have feelings. Probably.
 *
 * @param {any[]} arr - The source array (the full roster of excuses)
 * @param {number} count - How many to pick (the lucky few)
 * @returns {any[]} A random subset of the requested size
 */
export function pickRandom(arr, count) {
  return shuffle(arr).slice(0, Math.min(count, arr.length));
}
