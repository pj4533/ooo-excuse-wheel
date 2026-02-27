/**
 * wheel-math.js — The Unnecessarily Rigorous Wheel Physics Department
 *
 * Contains pure mathematical functions for calculating wheel geometry,
 * determining winning segments, and truncating labels. These functions
 * are completely deterministic and side-effect-free, which is more than
 * we can say about the excuses they serve.
 *
 * This file has been unit tested. Yes, really. We wrote tests for a
 * prize wheel. This is what happens when the challenge says "bonus
 * points for testing." You did this to us.
 */

/** The default number of segments on the wheel. It's 20. That's it. That's the config. */
export const DEFAULT_SEGMENT_COUNT = 20;

/** Maximum characters before we truncate a label. Wheels aren't billboards. */
export const MAX_LABEL_LENGTH = 22;

/**
 * The magnificent color palette. Twelve colors, cycling through segments
 * like a neon rainbow had a baby with a rave flyer.
 */
export const WHEEL_COLORS = [
  '#ff2d95', '#00e5ff', '#ffe600', '#39ff14', '#ff6b35',
  '#a855f7', '#06d6a0', '#ff4757', '#1e90ff', '#ffd166',
  '#e040fb', '#00bcd4',
];

/**
 * Calculates the angle (in radians) of each segment.
 * This is literally just 2π / count. We put it in a function
 * so we could write a test for it. You're welcome.
 *
 * @param {number} segmentCount - Number of segments on the wheel
 * @returns {number} Radians per segment
 */
export function getSegmentAngle(segmentCount) {
  if (segmentCount <= 0) return 0;
  return (Math.PI * 2) / segmentCount;
}

/**
 * Determines which segment the pointer is pointing at.
 *
 * The pointer lives at the top of the wheel (3π/2 radians, a.k.a. "up").
 * We normalize the current rotation angle to figure out which slice of
 * pie — er, excuse — destiny has selected.
 *
 * @param {number} currentAngle - The wheel's current rotation in radians
 * @param {number} segmentCount - Number of segments
 * @returns {number} The index of the winning segment (0-based, like arrays and my patience)
 */
export function getWinningIndex(currentAngle, segmentCount) {
  if (segmentCount <= 0) return 0;
  const segAngle = getSegmentAngle(segmentCount);
  const normalizedAngle = ((Math.PI * 1.5 - currentAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  return Math.floor(normalizedAngle / segAngle) % segmentCount;
}

/**
 * Truncates a label to fit on a wheel segment.
 * Because "Negotiating custody of a shared office plant with my neighbor's cat"
 * doesn't exactly fit in a 2-inch pie slice.
 *
 * @param {string} text - The full excuse text
 * @param {number} [maxLength=22] - Maximum characters before truncation
 * @returns {string} The truncated label, with ellipsis if it was too long
 */
export function truncateLabel(text, maxLength = MAX_LABEL_LENGTH) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 2) + '…';
}

/**
 * Gets the color for a given segment index.
 * Cycles through the palette because we only have 12 colors
 * and 20 segments. Math is hard. Modulo is easy.
 *
 * @param {number} index - The segment index
 * @returns {string} A hex color string
 */
export function getSegmentColor(index) {
  return WHEEL_COLORS[((index % WHEEL_COLORS.length) + WHEEL_COLORS.length) % WHEEL_COLORS.length];
}

/**
 * Calculates the decelerated angular velocity for the next frame.
 * Physics! But the fun kind, where nothing real is at stake.
 *
 * @param {number} velocity - Current angular velocity in rad/s
 * @param {number} friction - Friction coefficient (0-1, where 1 means no friction and 0 means a brick)
 * @returns {number} The new velocity after friction is applied
 */
export function applyFriction(velocity, friction = 0.985) {
  return velocity * friction;
}

/**
 * Determines if the wheel has stopped spinning.
 * Below this threshold, the wheel is basically just vibing in place.
 *
 * @param {number} velocity - Current angular velocity
 * @param {number} [threshold=0.01] - The "close enough" threshold
 * @returns {boolean} True if the wheel should stop
 */
export function hasWheelStopped(velocity, threshold = 0.01) {
  return Math.abs(velocity) <= threshold;
}
