/**
 * message.test.js — Testing String Concatenation Since 2024
 *
 * This entire test file exists to verify that we can prepend
 * "Out of Office: " to another string. We have 100% confidence
 * this works. We're testing it anyway. That's the kind of
 * thoroughness that got us into this mess.
 *
 * Total lines of test code: ~80
 * Total lines of code being tested: ~5
 * ROI: immeasurable (and not in the good way)
 */

import { describe, it, expect } from 'vitest';
import {
  OOO_PREFIX,
  formatOOOMessage,
  formatOOOMessageHTML,
} from '../src/message.js';

describe('The Sacred Prefix', () => {
  it('should be "Out of Office:" because HR said so', () => {
    expect(OOO_PREFIX).toBe('Out of Office:');
  });

  it('should not contain any profanity (this time)', () => {
    expect(OOO_PREFIX).not.toMatch(/[!@#$%^&*]/);
  });
});

describe('Message Formatting (the whole reason this file exists)', () => {
  it('should prepend the OOO prefix to an excuse', () => {
    const result = formatOOOMessage('Teaching my cat to file TPS reports');
    expect(result).toBe('Out of Office: Teaching my cat to file TPS reports');
  });

  it('should trim whitespace because we are professionals (sort of)', () => {
    const result = formatOOOMessage('  Befriending raccoons  ');
    expect(result).toBe('Out of Office: Befriending raccoons');
  });

  it('should handle null with a graceful fallback', () => {
    const result = formatOOOMessage(null);
    expect(result).toContain('Out of Office:');
    expect(result.length).toBeGreaterThan(OOO_PREFIX.length);
  });

  it('should handle undefined because JavaScript is JavaScript', () => {
    const result = formatOOOMessage(undefined);
    expect(result).toContain('Out of Office:');
  });

  it('should handle empty string with existential grace', () => {
    const result = formatOOOMessage('');
    expect(result).toContain('Out of Office:');
  });

  it('should handle a number passed as a string (type safety is for the strong)', () => {
    // If someone somehow passes a non-string, it should still work
    const result = formatOOOMessage(42);
    expect(result).toContain('Out of Office:');
  });

  it('should preserve special characters because excuses get creative', () => {
    const result = formatOOOMessage("My dog's 100% committed to chaos (it's a lifestyle)");
    expect(result).toBe("Out of Office: My dog's 100% committed to chaos (it's a lifestyle)");
  });
});

describe('HTML Message Formatting (for the fancy display)', () => {
  it('should wrap the prefix in a span with class "ooo-prefix"', () => {
    const result = formatOOOMessageHTML('Testing');
    expect(result).toContain('<span class="ooo-prefix">');
    expect(result).toContain('</span>');
  });

  it('should include the excuse text after the span', () => {
    const result = formatOOOMessageHTML('On safari in my backyard');
    expect(result).toContain('On safari in my backyard');
  });

  it('should handle null excuse with a fallback', () => {
    const result = formatOOOMessageHTML(null);
    expect(result).toContain('Gone. Just... gone.');
  });

  it('should handle empty string excuse with a fallback', () => {
    const result = formatOOOMessageHTML('');
    expect(result).toContain('Gone. Just... gone.');
  });
});
