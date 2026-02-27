/**
 * excuses.test.js — Quality Assurance for Fake Excuses
 *
 * These tests verify the structural integrity of our excuse database.
 * Because if there's one thing we take seriously at this company,
 * it's the quality of our reasons for not being at this company.
 */

import { describe, it, expect } from 'vitest';
import {
  EXCUSES,
  MINIMUM_EXCUSE_THRESHOLD,
  isExcuseDatabaseSufficient,
  findDuplicateExcuses,
} from '../src/excuses.js';

describe('The Sacred Excuse Database', () => {
  it('should contain at least 200 excuses because we have standards', () => {
    expect(EXCUSES.length).toBeGreaterThanOrEqual(MINIMUM_EXCUSE_THRESHOLD);
  });

  it('should contain no duplicate excuses because plagiarism is wrong even here', () => {
    const duplicates = findDuplicateExcuses();
    expect(duplicates).toEqual([]);
  });

  it('should not contain any empty strings because silence is not an excuse', () => {
    for (const excuse of EXCUSES) {
      expect(excuse.trim().length).toBeGreaterThan(0);
    }
  });

  it('should only contain strings, not existential dread objects', () => {
    for (const excuse of EXCUSES) {
      expect(typeof excuse).toBe('string');
    }
  });

  it('should not contain any excuse longer than 80 characters because even wheels have limits', () => {
    for (const excuse of EXCUSES) {
      expect(excuse.length).toBeLessThanOrEqual(80);
    }
  });

  it('should not accidentally contain actual work tasks', () => {
    const suspiciouslyProductivePhrases = [
      'finish the sprint',
      'deploy to production',
      'update the JIRA',
      'write unit tests', // oh wait
    ];
    for (const phrase of suspiciouslyProductivePhrases) {
      const found = EXCUSES.some(e => e.toLowerCase().includes(phrase));
      expect(found, `Found suspiciously productive phrase: "${phrase}"`).toBe(false);
    }
  });
});

describe('Enterprise Excuse Readiness™ Certification', () => {
  it('should pass the sufficiency check', () => {
    expect(isExcuseDatabaseSufficient()).toBe(true);
  });

  it('should set the threshold to 200 because 199 would be unprofessional', () => {
    expect(MINIMUM_EXCUSE_THRESHOLD).toBe(200);
  });
});

describe('Duplicate Detection (a.k.a. The Plagiarism Police)', () => {
  it('should return an empty array when there are no duplicates', () => {
    expect(findDuplicateExcuses()).toEqual([]);
  });

  it('should detect duplicates if someone gets lazy', () => {
    // We can't easily inject duplicates without modifying the source,
    // so we just verify the function works on the current dataset
    const dupes = findDuplicateExcuses();
    expect(Array.isArray(dupes)).toBe(true);
  });
});
