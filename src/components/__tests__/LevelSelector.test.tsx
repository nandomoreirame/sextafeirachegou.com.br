import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LevelSelector } from '../LevelSelector';

describe('LevelSelector', () => {
  const mockOnChange = vi.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render three level buttons', () => {
    render(<LevelSelector currentLevel="medio" onChange={mockOnChange} />);

    expect(screen.getByRole('radio', { name: /suave/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /médio/i })).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: /existencial/i }),
    ).toBeInTheDocument();
  });

  it('should mark the current level as checked', () => {
    render(
      <LevelSelector currentLevel="existencial" onChange={mockOnChange} />,
    );

    expect(screen.getByRole('radio', { name: /existencial/i })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('radio', { name: /suave/i })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('should call onChange when a different level is clicked', async () => {
    const user = userEvent.setup();
    render(<LevelSelector currentLevel="medio" onChange={mockOnChange} />);

    await user.click(screen.getByRole('radio', { name: /existencial/i }));
    expect(mockOnChange).toHaveBeenCalledWith('existencial');
  });

  it('should have radiogroup role with accessible label', () => {
    render(<LevelSelector currentLevel="medio" onChange={mockOnChange} />);

    const group = screen.getByRole('radiogroup');
    expect(group).toHaveAttribute(
      'aria-label',
      expect.stringContaining('desespero'),
    );
  });
});
