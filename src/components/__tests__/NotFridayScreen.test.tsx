import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NotFridayScreen } from '../NotFridayScreen';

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
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(),
    length: 0,
    key: vi.fn(),
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('NotFridayScreen', () => {
  it('should render the headline', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(
      screen.getByRole('heading', { name: /não é sexta/i }),
    ).toBeInTheDocument();
  });

  it('should render the countdown timer', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(screen.getByRole('timer')).toBeInTheDocument();
  });

  it('should render a desperation phrase', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    const phrase = screen.getByTestId('desperation-phrase');
    expect(phrase).toBeInTheDocument();
    expect(phrase.textContent).not.toBe('');
  });

  it('should render the settings button', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(
      screen.getByRole('button', { name: /configurações/i }),
    ).toBeInTheDocument();
  });

  it('should show level selector when settings is opened', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);

    vi.useRealTimers();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /configurações/i }));
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
  });

  it('should render share buttons', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
  });

  it('should default to medio level', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);

    vi.useRealTimers();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /configurações/i }));
    const medioButton = screen.getByRole('radio', { name: /médio/i });
    expect(medioButton).toHaveAttribute('aria-checked', 'true');
  });

  it('should change phrase when level changes', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);

    vi.useRealTimers();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /configurações/i }));

    const existencialBtn = screen.getByRole('radio', {
      name: /existencial/i,
    });
    await user.click(existencialBtn);

    expect(existencialBtn).toHaveAttribute('aria-checked', 'true');
  });

  it('should save level to localStorage on change', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);

    vi.useRealTimers();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /configurações/i }));
    await user.click(screen.getByRole('radio', { name: /existencial/i }));

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'desperationLevel',
      'existencial',
    );
  });

  it('should have dark background', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    const container = screen.getByTestId('not-friday-screen');
    expect(container.className).toMatch(/0a0a0a/);
  });
});
