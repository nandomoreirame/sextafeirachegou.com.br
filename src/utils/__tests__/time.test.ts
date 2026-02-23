import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  isFriday,
  getDaysUntilFriday,
  getNextFriday,
  calculateTimeToFriday,
} from '../time';

describe('isFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return true on Friday in Sao Paulo timezone', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    expect(isFriday()).toBe(true);
  });

  it('should return false on Monday in Sao Paulo timezone', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should return false on Thursday in Sao Paulo timezone', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should return true on Friday at 00:01 in Sao Paulo timezone', () => {
    // Friday 2026-02-27 03:01:00 UTC = Friday 00:01 in Sao Paulo (UTC-3)
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T03:01:00Z'));
    expect(isFriday()).toBe(true);
  });

  it('should return false on Thursday 23:59 UTC (Thursday 20:59 in Sao Paulo)', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T23:59:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should handle Saturday UTC that is still Friday in Sao Paulo', () => {
    // Saturday 2026-02-28 02:00 UTC = Friday 23:00 in Sao Paulo (UTC-3)
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T02:00:00Z'));
    expect(isFriday()).toBe(true);
  });

  it('should return false on Saturday in Sao Paulo', () => {
    // Saturday 2026-02-28 12:00 UTC = Saturday 09:00 in Sao Paulo
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should return false on Sunday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-01T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });
});

describe('getDaysUntilFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 on Friday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(0);
  });

  it('should return 4 on Monday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(4);
  });

  it('should return 1 on Thursday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(1);
  });

  it('should return 6 on Saturday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(6);
  });

  it('should return 5 on Sunday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-01T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(5);
  });

  it('should return 3 on Tuesday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-24T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(3);
  });

  it('should return 2 on Wednesday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-25T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(2);
  });
});

describe('getNextFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return next Friday 00:00 Sao Paulo when called on Monday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    const nextFriday = getNextFriday();
    // Next Friday is 2026-02-27, 00:00 Sao Paulo = 2026-02-27T03:00:00Z
    expect(nextFriday.toISOString()).toBe('2026-02-27T03:00:00.000Z');
  });

  it('should return next week Friday when called on Saturday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T12:00:00Z'));
    const nextFriday = getNextFriday();
    // Next Friday is 2026-03-06, 00:00 Sao Paulo = 2026-03-06T03:00:00Z
    expect(nextFriday.toISOString()).toBe('2026-03-06T03:00:00.000Z');
  });
});

describe('calculateTimeToFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return days, hours, minutes, seconds until Friday', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00:00 UTC = Monday 09:00 Sao Paulo
    // Next Friday 00:00 Sao Paulo = 2026-02-27 03:00 UTC
    // Diff: 3 days 15 hours 0 minutes 0 seconds
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    const result = calculateTimeToFriday();
    expect(result.days).toBe(3);
    expect(result.hours).toBe(15);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('should return all zeros on Friday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    const result = calculateTimeToFriday();
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('should handle Thursday evening (less than 1 day remaining)', () => {
    vi.useFakeTimers();
    // Thursday 2026-02-26 22:00:00 UTC = Thursday 19:00 Sao Paulo
    // Next Friday 00:00 Sao Paulo = 2026-02-27 03:00 UTC
    // Diff: 5 hours
    vi.setSystemTime(new Date('2026-02-26T22:00:00Z'));
    const result = calculateTimeToFriday();
    expect(result.days).toBe(0);
    expect(result.hours).toBe(5);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });
});
