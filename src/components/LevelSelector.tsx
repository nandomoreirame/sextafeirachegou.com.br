import {
  DESPERATION_LEVELS,
  LEVEL_LABELS,
  type DesperationLevel,
} from '@/data/phrases';

interface LevelSelectorProps {
  currentLevel: DesperationLevel;
  onChange: (level: DesperationLevel) => void;
}

export function LevelSelector({ currentLevel, onChange }: LevelSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Nível de desespero"
      className="flex flex-wrap justify-center gap-2"
    >
      {DESPERATION_LEVELS.map((level) => {
        const isActive = level === currentLevel;
        const { emoji, label } = LEVEL_LABELS[level];

        return (
          <button
            key={level}
            role="radio"
            aria-checked={isActive}
            aria-label={`${emoji} ${label}`}
            onClick={() => onChange(level)}
            className={`rounded-full px-5 py-2.5 text-base font-medium transition-all ${
              isActive
                ? 'bg-blue-500 text-white ring-2 ring-blue-500/30'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {emoji} {label}
          </button>
        );
      })}
    </div>
  );
}
