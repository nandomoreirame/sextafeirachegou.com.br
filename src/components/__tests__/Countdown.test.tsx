import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Countdown } from '../Countdown';

describe('Countdown', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render days, hours, minutes, seconds', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00:00 UTC
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    // Should show countdown values in the timer region
    const timer = screen.getByRole('timer');
    expect(timer).toBeInTheDocument();
    // Check that the timer contains numeric content
    expect(timer.textContent).toMatch(/\d/);
  });

  it('should display label text for days, hours, minutes, seconds', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    expect(screen.getByText('dias')).toBeInTheDocument();
    expect(screen.getByText('horas')).toBeInTheDocument();
    expect(screen.getByText('min')).toBeInTheDocument();
    expect(screen.getByText('seg')).toBeInTheDocument();
  });

  it('should have accessible timer role with label', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    const timer = screen.getByRole('timer');
    expect(timer).toHaveAttribute(
      'aria-label',
      expect.stringContaining('sexta'),
    );
  });
});
