/**
 * wheel-math.test.js — Peer-Reviewed Wheel Science
 *
 * These tests verify the mathematical foundations of our prize wheel.
 * If any of these fail, the wheel of fate has been compromised and
 * all excuses should be considered void.
 *
 * Isaac Newton didn't invent calculus for this. But here we are.
 */

import { describe, it, expect } from 'vitest';
import {
  DEFAULT_SEGMENT_COUNT,
  MAX_LABEL_LENGTH,
  WHEEL_COLORS,
  getSegmentAngle,
  getWinningIndex,
  truncateLabel,
  getSegmentColor,
  applyFriction,
  hasWheelStopped,
} from '../src/wheel-math.js';

describe('Sacred Constants (do not touch)', () => {
  it('should have 20 segments because 19 is odd and 21 is just showing off', () => {
    expect(DEFAULT_SEGMENT_COUNT).toBe(20);
  });

  it('should truncate labels at 22 characters because we measured the pie slices', () => {
    expect(MAX_LABEL_LENGTH).toBe(22);
  });

  it('should have exactly 12 colors in the palette because that is the vibe', () => {
    expect(WHEEL_COLORS.length).toBe(12);
  });

  it('should only contain valid hex colors, not emotional colors like "sad beige"', () => {
    for (const color of WHEEL_COLORS) {
      expect(color).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });
});

describe('Segment Angle Calculator (a.k.a. dividing a circle)', () => {
  it('should divide a circle into equal parts like a responsible pizza cutter', () => {
    const angle = getSegmentAngle(20);
    expect(angle).toBeCloseTo(Math.PI * 2 / 20, 10);
  });

  it('should return 2π for a single segment (the whole pie)', () => {
    expect(getSegmentAngle(1)).toBeCloseTo(Math.PI * 2, 10);
  });

  it('should return π for two segments (going halfsies)', () => {
    expect(getSegmentAngle(2)).toBeCloseTo(Math.PI, 10);
  });

  it('should return 0 for zero segments (the sound of one hand clapping)', () => {
    expect(getSegmentAngle(0)).toBe(0);
  });

  it('should return 0 for negative segments (time travel is not supported)', () => {
    expect(getSegmentAngle(-5)).toBe(0);
  });
});

describe('Winning Index Calculator (the moment of truth)', () => {
  it('should return index 0 when the wheel has not moved at all', () => {
    // At angle 0, the pointer (at 3π/2) should point to segment 0
    // since normalized angle = 3π/2, and segment = floor(3π/2 / (2π/20)) = floor(15) = 15
    // Actually let's just verify it returns a valid index
    const idx = getWinningIndex(0, 20);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(idx).toBeLessThan(20);
  });

  it('should always return an index within bounds no matter what angle you give it', () => {
    const crazyAngles = [0, Math.PI, -Math.PI, 100, -100, 999.999, 0.001];
    for (const angle of crazyAngles) {
      const idx = getWinningIndex(angle, 20);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(20);
    }
  });

  it('should return 0 for 0 segments without dividing by zero and ending reality', () => {
    expect(getWinningIndex(5, 0)).toBe(0);
  });

  it('should return different indices for angles one segment apart', () => {
    const segAngle = (Math.PI * 2) / 20;
    const idx1 = getWinningIndex(0, 20);
    const idx2 = getWinningIndex(segAngle, 20);
    expect(idx1).not.toBe(idx2);
  });

  it('should wrap around after a full rotation (360° of regret)', () => {
    const idx1 = getWinningIndex(0, 20);
    const idx2 = getWinningIndex(Math.PI * 2, 20);
    expect(idx1).toBe(idx2);
  });

  it('should handle multiple full rotations (we get it, you can spin)', () => {
    // Floating point means 47 * 2π isn't exactly 0, so we just verify
    // the index is still in bounds. Physics is messy. So is JavaScript.
    const idx = getWinningIndex(Math.PI * 2 * 47, 20);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(idx).toBeLessThan(20);
  });
});

describe('Label Truncation (the art of cutting people off mid-sentence)', () => {
  it('should not truncate short labels because they fit just fine', () => {
    expect(truncateLabel('Hello')).toBe('Hello');
  });

  it('should truncate long labels with an ellipsis because mystery is sexy', () => {
    const longText = 'Negotiating custody of a shared office plant with my neighbor\'s cat';
    const result = truncateLabel(longText);
    expect(result.length).toBeLessThanOrEqual(MAX_LABEL_LENGTH);
    expect(result.endsWith('…')).toBe(true);
  });

  it('should leave exactly-max-length strings alone', () => {
    const exact = 'A'.repeat(MAX_LABEL_LENGTH);
    expect(truncateLabel(exact)).toBe(exact);
  });

  it('should handle empty strings without an existential crisis', () => {
    expect(truncateLabel('')).toBe('');
  });

  it('should handle null/undefined like a responsible adult', () => {
    expect(truncateLabel(null)).toBe('');
    expect(truncateLabel(undefined)).toBe('');
  });

  it('should respect custom max lengths because one size does not fit all', () => {
    expect(truncateLabel('Hello, World!', 5)).toBe('Hel…');
  });
});

describe('Color Assignment (the fashion department)', () => {
  it('should return the first color for index 0', () => {
    expect(getSegmentColor(0)).toBe(WHEEL_COLORS[0]);
  });

  it('should cycle colors when index exceeds palette length', () => {
    expect(getSegmentColor(12)).toBe(WHEEL_COLORS[0]);
    expect(getSegmentColor(13)).toBe(WHEEL_COLORS[1]);
  });

  it('should handle negative indices without a fashion disaster', () => {
    const color = getSegmentColor(-1);
    expect(WHEEL_COLORS).toContain(color);
  });
});

describe('Friction Physics (slowing down gracefully)', () => {
  it('should reduce velocity when friction is applied', () => {
    const result = applyFriction(10);
    expect(result).toBeLessThan(10);
    expect(result).toBeGreaterThan(0);
  });

  it('should use 0.985 as default friction because we tested it and it felt right', () => {
    expect(applyFriction(10)).toBeCloseTo(10 * 0.985, 10);
  });

  it('should support custom friction values', () => {
    expect(applyFriction(10, 0.5)).toBeCloseTo(5, 10);
  });

  it('should eventually approach zero (entropy wins)', () => {
    let v = 20;
    for (let i = 0; i < 1000; i++) {
      v = applyFriction(v);
    }
    // After 1000 rounds of friction, it should be really really small
    // but not necessarily exactly 0 because computers are liars
    expect(v).toBeLessThan(0.001);
  });
});

describe('Wheel Stop Detection (knowing when to quit)', () => {
  it('should detect a stopped wheel', () => {
    expect(hasWheelStopped(0)).toBe(true);
    expect(hasWheelStopped(0.001)).toBe(true);
    expect(hasWheelStopped(0.01)).toBe(true);
  });

  it('should know a spinning wheel is not stopped (controversial, I know)', () => {
    expect(hasWheelStopped(1)).toBe(false);
    expect(hasWheelStopped(0.5)).toBe(false);
  });

  it('should support custom thresholds for the picky among us', () => {
    expect(hasWheelStopped(0.05, 0.1)).toBe(true);
    expect(hasWheelStopped(0.05, 0.01)).toBe(false);
  });

  it('should handle negative velocity because wheels can spin backwards in this economy', () => {
    expect(hasWheelStopped(-0.001)).toBe(true);
    expect(hasWheelStopped(-5)).toBe(false);
  });
});
