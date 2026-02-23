import { describe, it, expect } from 'vitest';
import {
  DESPERATION_PHRASES,
  FRIDAY_PHRASES,
  DESPERATION_LEVELS,
  LEVEL_LABELS,
  getRandomPhrase,
  getRandomFridayPhrase,
} from '../phrases';

describe('DESPERATION_LEVELS', () => {
  it('should have exactly 3 levels: suave, medio, existencial', () => {
    expect(DESPERATION_LEVELS).toEqual(['suave', 'medio', 'existencial']);
  });
});

describe('LEVEL_LABELS', () => {
  it('should have emoji and label for each level', () => {
    for (const level of DESPERATION_LEVELS) {
      expect(LEVEL_LABELS[level]).toHaveProperty('emoji');
      expect(LEVEL_LABELS[level]).toHaveProperty('label');
      expect(typeof LEVEL_LABELS[level].emoji).toBe('string');
      expect(typeof LEVEL_LABELS[level].label).toBe('string');
    }
  });
});

describe('DESPERATION_PHRASES', () => {
  it('should have keys for all 3 levels', () => {
    const levels = Object.keys(DESPERATION_PHRASES);
    expect(levels).toContain('suave');
    expect(levels).toContain('medio');
    expect(levels).toContain('existencial');
  });

  it('should have at least 10 phrases per level', () => {
    expect(DESPERATION_PHRASES.suave.length).toBeGreaterThanOrEqual(10);
    expect(DESPERATION_PHRASES.medio.length).toBeGreaterThanOrEqual(10);
    expect(DESPERATION_PHRASES.existencial.length).toBeGreaterThanOrEqual(10);
  });

  it('should have unique phrases within each level', () => {
    for (const level of DESPERATION_LEVELS) {
      const phrases = DESPERATION_PHRASES[level];
      const unique = new Set(phrases);
      expect(unique.size).toBe(phrases.length);
    }
  });

  it('should have no empty phrases', () => {
    for (const level of DESPERATION_LEVELS) {
      for (const phrase of DESPERATION_PHRASES[level]) {
        expect(phrase.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('FRIDAY_PHRASES', () => {
  it('should have at least 5 celebration phrases', () => {
    expect(FRIDAY_PHRASES.length).toBeGreaterThanOrEqual(5);
  });

  it('should have unique phrases', () => {
    const unique = new Set(FRIDAY_PHRASES);
    expect(unique.size).toBe(FRIDAY_PHRASES.length);
  });

  it('should have no empty phrases', () => {
    for (const phrase of FRIDAY_PHRASES) {
      expect(phrase.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('getRandomPhrase', () => {
  it('should return a string', () => {
    const phrase = getRandomPhrase('medio', 3);
    expect(typeof phrase).toBe('string');
    expect(phrase.length).toBeGreaterThan(0);
  });

  it('should interpolate X with daysRemaining', () => {
    // Find a phrase with X in it from each level
    for (const level of DESPERATION_LEVELS) {
      const phrasesWithX = DESPERATION_PHRASES[level].filter((p) =>
        p.includes('X'),
      );
      if (phrasesWithX.length > 0) {
        // Call many times to get a phrase with X interpolated
        let foundInterpolated = false;
        for (let i = 0; i < 200; i++) {
          const result = getRandomPhrase(level, 5);
          if (result.includes('5') && !result.includes('X')) {
            foundInterpolated = true;
            break;
          }
        }
        expect(foundInterpolated).toBe(true);
      }
    }
  });

  it('should return a phrase from the correct level', () => {
    // Run many times to verify phrases come from the right bank
    for (const level of DESPERATION_LEVELS) {
      for (let i = 0; i < 50; i++) {
        const result = getRandomPhrase(level, 3);
        // The result should be one of the phrases (with X replaced by 3)
        const possiblePhrases = DESPERATION_PHRASES[level].map((p) =>
          p.replace(/X/g, '3'),
        );
        expect(possiblePhrases).toContain(result);
      }
    }
  });
});

describe('getRandomFridayPhrase', () => {
  it('should return a phrase from FRIDAY_PHRASES', () => {
    for (let i = 0; i < 50; i++) {
      const phrase = getRandomFridayPhrase();
      expect(FRIDAY_PHRASES).toContain(phrase);
    }
  });
});
