import { useState, useEffect, useMemo, useCallback } from 'react';
import { getDaysUntilFriday } from '@/utils/time';
import { getRandomPhrase, type DesperationLevel } from '@/data/phrases';
import { Countdown } from './Countdown';
import { LevelSelector } from './LevelSelector';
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
  const daysUntil = getDaysUntilFriday();

  const phrase = useMemo(
    () => getRandomPhrase(level, daysUntil),
    [level, daysUntil],
  );

  useEffect(() => {
    setLevel(loadLevel());
  }, []);

  const handleLevelChange = useCallback((newLevel: DesperationLevel) => {
    setLevel(newLevel);
    saveLevel(newLevel);
  }, []);

  return (
    <div
      data-testid="not-friday-screen"
      className="flex h-screen w-full items-center justify-center bg-[#0a0a0a] px-4"
    >
      <div className="space-y-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl">
          NÃO É SEXTA
        </h1>

        <Countdown />

        <p
          data-testid="desperation-phrase"
          className="text-xl text-red-400 sm:text-2xl md:text-3xl"
        >
          {phrase}
        </p>

        <LevelSelector currentLevel={level} onChange={handleLevelChange} />

        <ShareButtons />
      </div>
    </div>
  );
}
