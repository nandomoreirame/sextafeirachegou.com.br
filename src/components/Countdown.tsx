import { useState, useEffect } from 'react';
import { calculateTimeToFriday } from '@/utils/time';

function padZero(n: number): string {
  return String(n).padStart(2, '0');
}

export function Countdown() {
  const [time, setTime] = useState(() => calculateTimeToFriday());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTimeToFriday());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label="Tempo restante até sexta-feira"
      className="flex items-center justify-center gap-2 sm:gap-4"
    >
      <div className="text-center">
        <span className="block font-mono text-3xl font-bold text-gray-400 sm:text-5xl md:text-6xl">
          {padZero(time.days)}
        </span>
        <span className="text-xs text-gray-500 sm:text-sm">dias</span>
      </div>
      <span className="font-mono text-3xl font-bold text-gray-400 opacity-50 sm:text-5xl md:text-6xl">
        :
      </span>
      <div className="text-center">
        <span className="block font-mono text-3xl font-bold text-gray-400 sm:text-5xl md:text-6xl">
          {padZero(time.hours)}
        </span>
        <span className="text-xs text-gray-500 sm:text-sm">horas</span>
      </div>
      <span className="font-mono text-3xl font-bold text-gray-400 opacity-50 sm:text-5xl md:text-6xl">
        :
      </span>
      <div className="text-center">
        <span className="block font-mono text-3xl font-bold text-gray-400 sm:text-5xl md:text-6xl">
          {padZero(time.minutes)}
        </span>
        <span className="text-xs text-gray-500 sm:text-sm">min</span>
      </div>
      <span className="font-mono text-3xl font-bold text-gray-400 opacity-50 sm:text-5xl md:text-6xl">
        :
      </span>
      <div className="text-center">
        <span className="block font-mono text-3xl font-bold text-gray-400 sm:text-5xl md:text-6xl">
          {padZero(time.seconds)}
        </span>
        <span className="text-xs text-gray-500 sm:text-sm">seg</span>
      </div>
    </div>
  );
}
