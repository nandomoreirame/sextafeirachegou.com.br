import { getRandomFridayPhrase } from '@/data/phrases';
import confetti from 'canvas-confetti';
import { useEffect, useMemo } from 'react';
import { GifBackground } from './GifBackground';
import { ShareButtons } from './ShareButtons';

const CONFETTI_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];

export function FridayScreen() {
  const phrase = useMemo(() => getRandomFridayPhrase(), []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: CONFETTI_COLORS,
      });
    }
  }, []);

  const shareText = `Só checando se já é sexta... É SEXTA! ${phrase.text}`;

  return (
    <div
      data-testid="friday-screen"
      className="relative flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-green-600 to-blue-600 px-4"
    >
      <GifBackground gif={phrase.gif} />

      <div className="relative z-10 space-y-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl">
          É SEXTA!
        </h1>

        <p
          data-testid="friday-phrase"
          className="text-xl text-white opacity-90 sm:text-2xl md:text-3xl"
        >
          {phrase.text}
        </p>

        <ShareButtons shareText={shareText} />
      </div>
    </div>
  );
}
