import { useState, useCallback } from 'react';
import { Twitter, MessageCircle, Copy, Check } from 'lucide-react';

const SITE_URL = 'https://sextafeirachegou.com.br';

const SHARE_TEXT = {
  twitter: 'É sexta? Descubra em: sextafeirachegou.com.br',
  whatsapp: 'Checando se já é sexta... sextafeirachegou.com.br',
};

export function ShareButtons() {
  const [copied, setCopied] = useState(false);

  const handleTwitter = useCallback(() => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT.twitter)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const handleWhatsApp = useCallback(() => {
    const url = `https://wa.me/?text=${encodeURIComponent(SHARE_TEXT.whatsapp)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail if clipboard is not available
    }
  }, []);

  const buttonBase =
    'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <button
        onClick={handleTwitter}
        aria-label="Compartilhar no Twitter"
        className={`${buttonBase} bg-[#1da1f2] hover:bg-[#1a8cd8]`}
      >
        <Twitter className="h-5 w-5" />
        <span>Twitter</span>
      </button>

      <button
        onClick={handleWhatsApp}
        aria-label="Compartilhar no WhatsApp"
        className={`${buttonBase} bg-[#25d366] hover:bg-[#20ba5a]`}
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp</span>
      </button>

      <button
        onClick={handleCopy}
        aria-label={copied ? 'Link copiado' : 'Copiar link'}
        className={`${buttonBase} bg-gray-600 hover:bg-gray-500`}
      >
        {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
        <span>{copied ? 'Copiado!' : 'Copiar'}</span>
      </button>
    </div>
  );
}
