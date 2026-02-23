import {
  getRandomPhrase,
  type DesperationLevel,
  type PhraseEntry,
} from '@/data/phrases';
import { getDaysUntilFriday } from '@/utils/time';
import { RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Countdown } from './Countdown';
import { GifBackground } from './GifBackground';
import { SettingsButton } from './SettingsButton';
import { ShareButtons } from './ShareButtons';

const DEFAULT_LEVEL: DesperationLevel = 'medio';
const STORAGE_KEY = 'desperationLevel';

function loadLevel(): DesperationLevel {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'suave' || saved === 'medio' || saved === 'existencial') {
      return saved;
    }
  } catch {
    // localStorage blocked or unavailable
  }
  return DEFAULT_LEVEL;
}

function saveLevel(level: DesperationLevel): void {
  try {
    localStorage.setItem(STORAGE_KEY, level);
  } catch {
    // Silently fail
  }
}

export function NotFridayScreen() {
  const [level, setLevel] = useState<DesperationLevel>(DEFAULT_LEVEL);
  const [phrase, setPhrase] = useState<PhraseEntry>({ text: '', gif: '' });
  const daysUntil = getDaysUntilFriday();

  useEffect(() => {
    setLevel(loadLevel());
  }, []);

  useEffect(() => {
    setPhrase(getRandomPhrase(level, daysUntil));
  }, [level, daysUntil]);

  const handleLevelChange = useCallback((newLevel: DesperationLevel) => {
    setLevel(newLevel);
    saveLevel(newLevel);
  }, []);

  const handleShuffle = useCallback(() => {
    setPhrase(getRandomPhrase(level, daysUntil));
  }, [level, daysUntil]);

  const shareText = `Só checando se já é sexta... JÁ É SEXTA? ${phrase.text}`;

  return (
    <div
      data-testid="not-friday-screen"
      className="relative flex min-h-dvh w-full items-center justify-center bg-[#0a0a0a] px-4"
    >
      <GifBackground gif={phrase.gif} />

      <div className="relative z-10 space-y-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl">
          NÃO É SEXTA
        </h1>

        <div className="flex flex-col items-center justify-center gap-3 md:flex-row">
          <p
            data-testid="desperation-phrase"
            className="text-xl text-red-400 sm:text-2xl md:text-3xl"
          >
            {phrase.text}
          </p>
          <button
            onClick={handleShuffle}
            aria-label="Trocar frase"
            className="rounded-full p-1.5 text-gray-400/60 transition-colors hover:bg-white/10 hover:text-gray-400"
          >
            <RefreshCw className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        <Countdown />

        <ShareButtons shareText={shareText} />
      </div>

      <SettingsButton currentLevel={level} onLevelChange={handleLevelChange} />
    </div>
  );
}
