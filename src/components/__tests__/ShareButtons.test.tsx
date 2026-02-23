import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ShareButtons } from '../ShareButtons';

describe('ShareButtons', () => {
  let mockWriteText: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    // Mock clipboard API
    mockWriteText = vi.fn().mockResolvedValue(undefined);

    // Delete existing clipboard if present

    delete (navigator as unknown as Record<string, unknown>).clipboard;

    // Define new clipboard mock
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: mockWriteText,
      },
      writable: true,
      configurable: true,
    });
  });

  it('should render Twitter, WhatsApp, and Copy Link buttons', () => {
    render(<ShareButtons />);

    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /whatsapp/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copiar/i })).toBeInTheDocument();
  });

  it('should copy link to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup();

    // Setup spy on navigator.clipboard.writeText directly
    const writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText');

    render(<ShareButtons />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(writeTextSpy).toHaveBeenCalledWith(
      'https://sextafeirachegou.com.br',
    );

    writeTextSpy.mockRestore();
  });

  it('should show feedback text after copying', async () => {
    const user = userEvent.setup();
    render(<ShareButtons />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(screen.getByText(/copiado/i)).toBeInTheDocument();
  });
});
