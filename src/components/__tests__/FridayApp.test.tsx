import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FridayApp } from '../FridayApp';

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn(),
    clear: vi.fn(),
    length: 0,
    key: vi.fn(),
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('FridayApp', () => {
  it('should render FridayScreen on Friday', () => {
    vi.useFakeTimers();
    // Friday 2026-02-27 12:00 UTC
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('friday-screen')).toBeInTheDocument();
  });

  it('should render NotFridayScreen on Monday', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00 UTC
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('not-friday-screen')).toBeInTheDocument();
  });

  it('should render NotFridayScreen on Wednesday', () => {
    vi.useFakeTimers();
    // Wednesday 2026-02-25 12:00 UTC
    vi.setSystemTime(new Date('2026-02-25T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('not-friday-screen')).toBeInTheDocument();
  });
});
