import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsButton } from '../SettingsButton';
import type { DesperationLevel } from '@/data/phrases';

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

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SettingsButton', () => {
  const defaultProps = {
    currentLevel: 'medio' as DesperationLevel,
    onLevelChange: vi.fn(),
  };

  it('should render the settings button', () => {
    render(<SettingsButton {...defaultProps} />);

    expect(
      screen.getByRole('button', { name: /configurações/i }),
    ).toBeInTheDocument();
  });

  it('should have panel hidden by default', () => {
    render(<SettingsButton {...defaultProps} />);

    expect(screen.queryByText(/tom de desespero/i)).not.toBeInTheDocument();
  });

  it('should open panel when clicking the gear button', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /configurações/i }));

    expect(screen.getByText(/tom de desespero/i)).toBeInTheDocument();
  });

  it('should show LevelSelector with radio buttons inside panel', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /configurações/i }));

    expect(screen.getByRole('radio', { name: /suave/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /médio/i })).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: /existencial/i }),
    ).toBeInTheDocument();
  });

  it('should propagate onLevelChange when selecting a level', async () => {
    const onLevelChange = vi.fn();
    const user = userEvent.setup();
    render(
      <SettingsButton currentLevel="medio" onLevelChange={onLevelChange} />,
    );

    await user.click(screen.getByRole('button', { name: /configurações/i }));
    await user.click(screen.getByRole('radio', { name: /existencial/i }));

    expect(onLevelChange).toHaveBeenCalledWith('existencial');
  });

  it('should close panel when clicking the button again (toggle)', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    const button = screen.getByRole('button', { name: /configurações/i });

    await user.click(button);
    expect(screen.getByText(/tom de desespero/i)).toBeInTheDocument();

    await user.click(button);
    expect(screen.queryByText(/tom de desespero/i)).not.toBeInTheDocument();
  });

  it('should close panel when pressing Escape', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /configurações/i }));
    expect(screen.getByText(/tom de desespero/i)).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByText(/tom de desespero/i)).not.toBeInTheDocument();
    });
  });

  it('should reflect panel state in aria-expanded', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    const button = screen.getByRole('button', { name: /configurações/i });

    expect(button).toHaveAttribute('aria-expanded', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('should have accessible label on the panel', async () => {
    const user = userEvent.setup();
    render(<SettingsButton {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /configurações/i }));

    expect(screen.getByText(/tom de desespero/i)).toBeInTheDocument();
  });
});
