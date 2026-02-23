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

  it('should have unique phrase texts within each level', () => {
    for (const level of DESPERATION_LEVELS) {
      const texts = DESPERATION_PHRASES[level].map((p) => p.text);
      const unique = new Set(texts);
      expect(unique.size).toBe(texts.length);
    }
  });

  it('should have unique gif filenames within each level', () => {
    for (const level of DESPERATION_LEVELS) {
      const gifs = DESPERATION_PHRASES[level].map((p) => p.gif);
      const unique = new Set(gifs);
      expect(unique.size).toBe(gifs.length);
    }
  });

  it('should have no empty phrases', () => {
    for (const level of DESPERATION_LEVELS) {
      for (const phrase of DESPERATION_PHRASES[level]) {
        expect(phrase.text.trim().length).toBeGreaterThan(0);
        expect(phrase.gif.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('each entry should have text and gif fields', () => {
    for (const level of DESPERATION_LEVELS) {
      for (const phrase of DESPERATION_PHRASES[level]) {
        expect(phrase).toHaveProperty('text');
        expect(phrase).toHaveProperty('gif');
        expect(typeof phrase.text).toBe('string');
        expect(typeof phrase.gif).toBe('string');
      }
    }
  });
});

describe('FRIDAY_PHRASES', () => {
  it('should have at least 5 celebration phrases', () => {
    expect(FRIDAY_PHRASES.length).toBeGreaterThanOrEqual(5);
  });

  it('should have unique phrase texts', () => {
    const texts = FRIDAY_PHRASES.map((p) => p.text);
    const unique = new Set(texts);
    expect(unique.size).toBe(texts.length);
  });

  it('should have no empty phrases', () => {
    for (const phrase of FRIDAY_PHRASES) {
      expect(phrase.text.trim().length).toBeGreaterThan(0);
      expect(phrase.gif.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('getRandomPhrase', () => {
  it('should return a PhraseEntry with text and gif', () => {
    const phrase = getRandomPhrase('medio', 3);
    expect(typeof phrase.text).toBe('string');
    expect(typeof phrase.gif).toBe('string');
    expect(phrase.text.length).toBeGreaterThan(0);
    expect(phrase.gif.length).toBeGreaterThan(0);
  });

  it('should interpolate X with daysRemaining', () => {
    for (const level of DESPERATION_LEVELS) {
      const phrasesWithX = DESPERATION_PHRASES[level].filter((p) =>
        p.text.includes('X'),
      );
      if (phrasesWithX.length > 0) {
        let foundInterpolated = false;
        for (let i = 0; i < 200; i++) {
          const result = getRandomPhrase(level, 5);
          if (result.text.includes('5') && !result.text.includes('X')) {
            foundInterpolated = true;
            break;
          }
        }
        expect(foundInterpolated).toBe(true);
      }
    }
  });

  it('should return a phrase from the correct level', () => {
    for (const level of DESPERATION_LEVELS) {
      for (let i = 0; i < 50; i++) {
        const result = getRandomPhrase(level, 3);
        const possibleTexts = DESPERATION_PHRASES[level].map((p) =>
          p.text.replace(/X/g, '3'),
        );
        expect(possibleTexts).toContain(result.text);
      }
    }
  });

  it('should return a gif matching the phrase', () => {
    for (const level of DESPERATION_LEVELS) {
      for (let i = 0; i < 50; i++) {
        const result = getRandomPhrase(level, 3);
        const possibleGifs = DESPERATION_PHRASES[level].map((p) => p.gif);
        expect(possibleGifs).toContain(result.gif);
      }
    }
  });
});

describe('getRandomFridayPhrase', () => {
  it('should return a PhraseEntry from FRIDAY_PHRASES', () => {
    for (let i = 0; i < 50; i++) {
      const phrase = getRandomFridayPhrase();
      const possibleTexts = FRIDAY_PHRASES.map((p) => p.text);
      expect(possibleTexts).toContain(phrase.text);
    }
  });
});
