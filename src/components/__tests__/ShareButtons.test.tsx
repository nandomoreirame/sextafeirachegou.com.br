import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ShareButtons } from '../ShareButtons';

const TEST_SHARE_TEXT =
  'Só checando se já é sexta... NÃO É SEXTA! Respire fundo, logo é sexta.';

describe('ShareButtons', () => {
  let mockWriteText: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockWriteText = vi.fn().mockResolvedValue(undefined);

    delete (navigator as unknown as Record<string, unknown>).clipboard;

    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: mockWriteText,
      },
      writable: true,
      configurable: true,
    });
  });

  it('should render Twitter, WhatsApp, and Copy Link buttons', () => {
    render(<ShareButtons shareText={TEST_SHARE_TEXT} />);

    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /whatsapp/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copiar/i })).toBeInTheDocument();
  });

  it('should copy full share text with URL when copy button is clicked', async () => {
    const user = userEvent.setup();

    const writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText');

    render(<ShareButtons shareText={TEST_SHARE_TEXT} />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(writeTextSpy).toHaveBeenCalledWith(
      `${TEST_SHARE_TEXT} https://sextafeirachegou.com.br`,
    );

    writeTextSpy.mockRestore();
  });

  it('should show check icon after copying', async () => {
    const user = userEvent.setup();
    render(<ShareButtons shareText={TEST_SHARE_TEXT} />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(
      screen.getByRole('button', { name: /copiado/i }),
    ).toBeInTheDocument();
  });
});
