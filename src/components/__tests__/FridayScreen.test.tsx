import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FridayScreen } from '../FridayScreen';

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

// Mock window.matchMedia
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
});

describe('FridayScreen', () => {
  it('should render the headline', () => {
    render(<FridayScreen />);
    expect(screen.getByRole('heading', { name: /sexta/i })).toBeInTheDocument();
  });

  it('should render a celebration phrase', () => {
    render(<FridayScreen />);
    const paragraph = screen.getByTestId('friday-phrase');
    expect(paragraph).toBeInTheDocument();
    expect(paragraph.textContent).not.toBe('');
  });

  it('should render share buttons', () => {
    render(<FridayScreen />);
    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
  });

  it('should have a festive gradient background', () => {
    render(<FridayScreen />);
    const container = screen.getByTestId('friday-screen');
    expect(container.className).toMatch(/gradient/);
  });

  it('should fire confetti when motion is not reduced', async () => {
    const confetti = (await import('canvas-confetti')).default;
    render(<FridayScreen />);
    expect(confetti).toHaveBeenCalled();
  });

  it('should NOT fire confetti when prefers-reduced-motion is set', async () => {
    const confetti = (await import('canvas-confetti')).default;
    vi.mocked(confetti).mockClear();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(<FridayScreen />);
    expect(confetti).not.toHaveBeenCalled();
  });
});
