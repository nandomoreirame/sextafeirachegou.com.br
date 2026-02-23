# MVP Implementation Plan - sextafeirachegou.com.br

> **For Claude:** REQUIRED SUB-SKILL: Use implement-plan to implement this plan task-by-task.

**Goal:** Implement the full MVP of sextafeirachegou.com.br: a single-page Brazilian humor site that detects if it's Friday (Sao Paulo timezone) and shows either a confetti celebration or a dramatic countdown with desperation phrases.

**Architecture:** Astro v5 static site with React islands for interactive components. Two conditional screens (FridayScreen / NotFridayScreen) rendered inside a FridayApp orchestrator component hydrated with `client:load`. All state is local (React hooks + localStorage). Zero backend.

**Tech Stack:** Astro 5.17, React 19, TypeScript, Tailwind CSS v4, Vitest + React Testing Library, canvas-confetti, Framer Motion, Lucide React

---

## Current Project State

**Already done (scaffold):**

- Astro + React + Tailwind CSS v4 configured (`astro.config.mjs`)
- TypeScript strict mode (`tsconfig.json` with `@/*` path alias)
- ESLint + Prettier + Husky + lint-staged
- Starwind UI initialized (Button component available)
- Base layout (`src/layouts/Layout.astro`) with Google Fonts (Inter + JetBrains Mono), OG meta tags
- Placeholder page (`src/pages/index.astro`)
- Vitest installed but NOT configured (no `vitest.config.ts`, no test files)

**What needs to be built:**

- Vitest + React Testing Library configuration
- `src/utils/time.ts` - timezone detection, isFriday(), countdown calculation
- `src/data/phrases.ts` - 30 desperation phrases (10 per level) + Friday celebration phrases
- React island components: FridayApp, FridayScreen, NotFridayScreen, Countdown, LevelSelector, ShareButtons
- Install runtime deps: `canvas-confetti`, `lucide-react`, `framer-motion`
- Static assets: `public/favicon.svg`
- Wire FridayApp into `index.astro` with `client:load`
- Accessibility: `prefers-reduced-motion`, `<noscript>` fallback, ARIA attributes

---

## Task 1: Configure Vitest with React Testing Library

**Files:**

- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/utils/__tests__/smoke.test.ts`

**Step 1: Install test dependencies**

```bash
pnpm add -D @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react
```

**Step 2: Create Vitest config**

Create `vitest.config.ts`:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/test/**', 'src/env.d.ts', 'src/**/*.astro'],
    },
  },
});
```

**Step 3: Create test setup file**

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest';
```

**Step 4: Write a smoke test to verify setup**

Create `src/utils/__tests__/smoke.test.ts`:

```ts
import { describe, it, expect } from 'vitest';

describe('test setup', () => {
  it('should run tests correctly', () => {
    expect(1 + 1).toBe(2);
  });
});
```

**Step 5: Run test to verify setup works**

```bash
pnpm vitest run
```

Expected: PASS (1 test passed)

**Step 6: Commit**

```bash
git add vitest.config.ts src/test/setup.ts src/utils/__tests__/smoke.test.ts package.json pnpm-lock.yaml
git commit -m "chore(config): configure Vitest with React Testing Library and jsdom"
```

---

## Task 2: Implement Time Utilities (TDD)

**Files:**

- Create: `src/utils/time.ts`
- Create: `src/utils/__tests__/time.test.ts`
- Delete: `src/utils/__tests__/smoke.test.ts` (replaced by real tests)

**Step 1: Write the failing tests**

Create `src/utils/__tests__/time.test.ts`:

```ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  isFriday,
  getDaysUntilFriday,
  getNextFriday,
  calculateTimeToFriday,
} from '../time';

describe('isFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return true on Friday in Sao Paulo timezone', () => {
    // Friday 2026-02-27 12:00:00 UTC = Friday 09:00 in Sao Paulo (UTC-3)
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    expect(isFriday()).toBe(true);
  });

  it('should return false on Monday in Sao Paulo timezone', () => {
    // Monday 2026-02-23 12:00:00 UTC = Monday 09:00 in Sao Paulo
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should return false on Thursday in Sao Paulo timezone', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T12:00:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should return true on Friday at 00:01 in Sao Paulo timezone', () => {
    // Friday 2026-02-27 03:01:00 UTC = Friday 00:01 in Sao Paulo (UTC-3)
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T03:01:00Z'));
    expect(isFriday()).toBe(true);
  });

  it('should handle timezone boundary: Thursday 23:59 UTC is Friday 20:59 BRT (still Thursday in SP? No, UTC-3 means ahead)', () => {
    // Thursday 2026-02-26 23:59 UTC = Thursday 20:59 in Sao Paulo
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T23:59:00Z'));
    expect(isFriday()).toBe(false);
  });

  it('should handle Saturday: early Saturday UTC that is still Friday in Sao Paulo', () => {
    // Saturday 2026-02-28 02:00 UTC = Friday 23:00 in Sao Paulo (UTC-3)
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T02:00:00Z'));
    expect(isFriday()).toBe(true);
  });
});

describe('getDaysUntilFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 on Friday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(0);
  });

  it('should return 4 on Monday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(4);
  });

  it('should return 1 on Thursday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-26T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(1);
  });

  it('should return 6 on Saturday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-28T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(6);
  });

  it('should return 5 on Sunday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-01T12:00:00Z'));
    expect(getDaysUntilFriday()).toBe(5);
  });
});

describe('getNextFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return next Friday 00:00 Sao Paulo time when called on Monday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    const nextFriday = getNextFriday();
    // Next Friday is 2026-02-27, 00:00 Sao Paulo = 2026-02-27T03:00:00Z
    expect(nextFriday.getUTCFullYear()).toBe(2026);
    expect(nextFriday.getUTCMonth()).toBe(1); // February = 1
    expect(nextFriday.getUTCDate()).toBe(27);
    expect(nextFriday.getUTCHours()).toBe(3); // 00:00 BRT = 03:00 UTC
  });
});

describe('calculateTimeToFriday', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return days, hours, minutes, seconds until Friday', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00:00 UTC = Monday 09:00 Sao Paulo
    // Next Friday 00:00 Sao Paulo = 2026-02-27 03:00 UTC
    // Diff: 3 days 15 hours 0 minutes 0 seconds
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));
    const result = calculateTimeToFriday();
    expect(result.days).toBe(3);
    expect(result.hours).toBe(15);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it('should return all zeros on Friday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));
    const result = calculateTimeToFriday();
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/utils/__tests__/time.test.ts
```

Expected: FAIL (module not found `../time`)

**Step 3: Implement the time utilities**

Create `src/utils/time.ts`:

```ts
const SAO_PAULO_TZ = 'America/Sao_Paulo';
const FRIDAY = 5;

function getSaoPauloDate(date: Date = new Date()): {
  weekday: number;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SAO_PAULO_TZ,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
    weekday: 'short',
  }).formatToParts(date);

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    weekday: weekdayMap[weekdayStr] ?? 0,
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') === 24 ? 0 : get('hour'),
    minute: get('minute'),
    second: get('second'),
  };
}

export function isFriday(date: Date = new Date()): boolean {
  return getSaoPauloDate(date).weekday === FRIDAY;
}

export function getDaysUntilFriday(date: Date = new Date()): number {
  const { weekday } = getSaoPauloDate(date);
  if (weekday === FRIDAY) return 0;
  return (FRIDAY - weekday + 7) % 7 || 7;
}

export function getNextFriday(date: Date = new Date()): Date {
  const spDate = getSaoPauloDate(date);
  const daysUntil = getDaysUntilFriday(date);

  if (daysUntil === 0) {
    return date;
  }

  // Build a date string for the target Friday at 00:00 Sao Paulo
  const target = new Date(date);
  target.setUTCDate(target.getUTCDate() + daysUntil);

  // Create the target date at 00:00 Sao Paulo time
  // Sao Paulo is UTC-3, so 00:00 BRT = 03:00 UTC
  const spYear = spDate.year;
  const spMonth = spDate.month;
  const spDay = spDate.day + daysUntil;

  // Use Intl to get the correct UTC offset for the target date
  const targetStr = `${spYear}-${String(spMonth).padStart(2, '0')}-${String(spDay).padStart(2, '0')}T00:00:00`;
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: SAO_PAULO_TZ,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });

  // Create date at midnight Sao Paulo
  // Standard time: UTC-3, so midnight = 03:00 UTC
  const friday = new Date(
    `${spYear}-${String(spMonth).padStart(2, '0')}-${String(spDay).padStart(2, '0')}T03:00:00Z`,
  );
  return friday;
}

export interface TimeToFriday {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function calculateTimeToFriday(date: Date = new Date()): TimeToFriday {
  if (isFriday(date)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const nextFriday = getNextFriday(date);
  const diffMs = nextFriday.getTime() - date.getTime();

  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}
```

> **Note:** The `getNextFriday` implementation uses UTC-3 offset for Sao Paulo standard time. During DST, Brazil no longer observes daylight saving (abolished in 2019), so UTC-3 is constant.

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/utils/__tests__/time.test.ts
```

Expected: PASS (all tests green)

**Step 5: Delete smoke test and commit**

```bash
rm src/utils/__tests__/smoke.test.ts
git add src/utils/time.ts src/utils/__tests__/time.test.ts
git commit -m "feat(utils): add time utilities with Sao Paulo timezone detection"
```

---

## Task 3: Implement Phrase Data (TDD)

**Files:**

- Create: `src/data/phrases.ts`
- Create: `src/data/__tests__/phrases.test.ts`

**Step 1: Write the failing tests**

Create `src/data/__tests__/phrases.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import {
  DESPERATION_PHRASES,
  FRIDAY_PHRASES,
  getRandomPhrase,
  getRandomFridayPhrase,
  type DesperationLevel,
} from '../phrases';

describe('DESPERATION_PHRASES', () => {
  it('should have exactly 3 levels: suave, medio, existencial', () => {
    const levels = Object.keys(DESPERATION_PHRASES);
    expect(levels).toEqual(['suave', 'medio', 'existencial']);
  });

  it('should have at least 10 phrases per level', () => {
    expect(DESPERATION_PHRASES.suave.length).toBeGreaterThanOrEqual(10);
    expect(DESPERATION_PHRASES.medio.length).toBeGreaterThanOrEqual(10);
    expect(DESPERATION_PHRASES.existencial.length).toBeGreaterThanOrEqual(10);
  });

  it('should have unique phrases within each level', () => {
    for (const level of ['suave', 'medio', 'existencial'] as const) {
      const phrases = DESPERATION_PHRASES[level];
      const unique = new Set(phrases);
      expect(unique.size).toBe(phrases.length);
    }
  });
});

describe('FRIDAY_PHRASES', () => {
  it('should have at least 5 celebration phrases', () => {
    expect(FRIDAY_PHRASES.length).toBeGreaterThanOrEqual(5);
  });

  it('should have unique phrases', () => {
    const unique = new Set(FRIDAY_PHRASES);
    expect(unique.size).toBe(FRIDAY_PHRASES.length);
  });
});

describe('getRandomPhrase', () => {
  it('should return a phrase from the specified level', () => {
    const levels: DesperationLevel[] = ['suave', 'medio', 'existencial'];
    for (const level of levels) {
      const phrase = getRandomPhrase(level, 3);
      expect(DESPERATION_PHRASES[level]).toContain(phrase);
    }
  });

  it('should interpolate X with daysRemaining', () => {
    const levels: DesperationLevel[] = ['suave', 'medio', 'existencial'];
    for (const level of levels) {
      // Find a phrase with X in it
      const phraseWithX = DESPERATION_PHRASES[level].find((p) =>
        p.includes('X'),
      );
      if (phraseWithX) {
        const result = getRandomPhrase(level, 3);
        // Since it's random, just verify it doesn't contain uninterpolated X
        // by calling many times
        let foundInterpolated = false;
        for (let i = 0; i < 100; i++) {
          const r = getRandomPhrase(level, 3);
          if (r.includes('3') && !r.includes('X')) {
            foundInterpolated = true;
            break;
          }
        }
        if (phraseWithX) {
          expect(foundInterpolated).toBe(true);
        }
      }
    }
  });
});

describe('getRandomFridayPhrase', () => {
  it('should return a phrase from FRIDAY_PHRASES', () => {
    const phrase = getRandomFridayPhrase();
    expect(FRIDAY_PHRASES).toContain(phrase);
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/data/__tests__/phrases.test.ts
```

Expected: FAIL (module not found `../phrases`)

**Step 3: Implement the phrase data**

Create `src/data/phrases.ts`:

```ts
export type DesperationLevel = 'suave' | 'medio' | 'existencial';

export const DESPERATION_LEVELS: DesperationLevel[] = [
  'suave',
  'medio',
  'existencial',
];

export const LEVEL_LABELS: Record<
  DesperationLevel,
  { emoji: string; label: string }
> = {
  suave: { emoji: '\u{1F610}', label: 'Suave' },
  medio: { emoji: '\u{1F62B}', label: 'Medio' },
  existencial: { emoji: '\u{1F480}', label: 'Existencial' },
};

export const DESPERATION_PHRASES: Record<DesperationLevel, string[]> = {
  suave: [
    'Calma, faltam apenas X dias para sexta.',
    'Nao e sexta ainda, mas voce consegue.',
    'A semana esta caminhando, tenha paciencia.',
    'Falta um pouco, mas logo chega.',
    'Nao desanime, sexta esta chegando.',
    'Respire fundo, logo e sexta.',
    'Um dia de cada vez, voce consegue.',
    'A sexta esta no horizonte.',
    'Ainda nao, mas em breve.',
    'So mais alguns dias.',
  ],
  medio: [
    'Ainda nao e sexta. Respira.',
    'Infelizmente, ainda faltam X dias.',
    'Serio? Voce achou que ja era sexta?',
    'NAO. Ainda faltam X dias de sofrimento.',
    'A semana esta demorando demais, ne?',
    'Nem na metade ainda. Forca.',
    'Voce aguenta mais X dias... eu acho.',
    'Segunda de novo? Ah nao, pera... ainda nao e sexta.',
    'Sexta-feira esta longe, meu amigo.',
    'Aguenta firme, falta bastante coisa.',
  ],
  existencial: [
    'NAO. E voce sabe disso.',
    'Nem tenta. Faltam X dias de agonia.',
    'Sexta? HAHAHAHA. Faltam X dias.',
    'O tempo e uma ilusao. Mas sim, ainda faltam X dias.',
    'Voce realmente achou que seria facil?',
    'A vida e dor. Faltam X dias.',
    'Abandone toda esperanca. Ainda nao e sexta.',
    'Por que voce esta checando? Obviamente nao e.',
    'O vazio existencial continua por X dias.',
    'Voce ja sabe a resposta. Por que insiste?',
  ],
};

export const FRIDAY_PHRASES: string[] = [
  'FINALMENTE! Voce sobreviveu a semana!',
  'E SEXTA! O fim de semana esta aqui!',
  'Parabens por ter chegado vivo ate aqui!',
  'E SEXTA, MEU CONSAGRADO!',
  'Agora voce pode desligar o despertador sem culpa!',
  'Voce venceu a semana. Descanse, guerreiro.',
  'O melhor dia da semana finalmente chegou!',
  'Largue tudo! E sexta-feira!',
  'A semana acabou. Voce merece isso.',
  'Sexta-feira: o dia em que a esperanca se renova.',
];

export function getRandomPhrase(
  level: DesperationLevel,
  daysRemaining: number,
): string {
  const phrases = DESPERATION_PHRASES[level];
  const index = Math.floor(Math.random() * phrases.length);
  return phrases[index].replace(/X/g, String(daysRemaining));
}

export function getRandomFridayPhrase(): string {
  const index = Math.floor(Math.random() * FRIDAY_PHRASES.length);
  return FRIDAY_PHRASES[index];
}
```

> **Note:** Phrases use ASCII-safe characters intentionally. Portuguese accents (acentos) should be added during a polish step or by the implementer as they see fit. The PRD phrases serve as the source of truth for final wording.

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/data/__tests__/phrases.test.ts
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/data/phrases.ts src/data/__tests__/phrases.test.ts
git commit -m "feat(data): add desperation and Friday phrase banks with 3 levels"
```

---

## Task 4: Install Runtime Dependencies

**Files:**

- Modify: `package.json`

**Step 1: Install canvas-confetti, lucide-react, framer-motion**

```bash
pnpm add canvas-confetti lucide-react framer-motion
pnpm add -D @types/canvas-confetti
```

**Step 2: Verify build still works**

```bash
pnpm build
```

Expected: Build succeeds with no errors

**Step 3: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "chore(deps): add canvas-confetti, lucide-react, and framer-motion"
```

---

## Task 5: Implement Countdown Component (TDD)

**Files:**

- Create: `src/components/Countdown.tsx`
- Create: `src/components/__tests__/Countdown.test.tsx`

**Step 1: Write the failing test**

Create `src/components/__tests__/Countdown.test.tsx`:

```tsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Countdown } from '../Countdown';

describe('Countdown', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render days, hours, minutes, seconds', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00:00 UTC
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    // Should show countdown values in the timer region
    const timer = screen.getByRole('timer');
    expect(timer).toBeInTheDocument();
    // Check that the timer contains numeric content
    expect(timer.textContent).toMatch(/\d/);
  });

  it('should display label text for days, hours, minutes, seconds', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    expect(screen.getByText('dias')).toBeInTheDocument();
    expect(screen.getByText('horas')).toBeInTheDocument();
    expect(screen.getByText('min')).toBeInTheDocument();
    expect(screen.getByText('seg')).toBeInTheDocument();
  });

  it('should have accessible timer role with label', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<Countdown />);

    const timer = screen.getByRole('timer');
    expect(timer).toHaveAttribute(
      'aria-label',
      expect.stringContaining('sexta'),
    );
  });
});
```

**Step 2: Run test to verify it fails**

```bash
pnpm vitest run src/components/__tests__/Countdown.test.tsx
```

Expected: FAIL (module not found `../Countdown`)

**Step 3: Implement the Countdown component**

Create `src/components/Countdown.tsx`:

```tsx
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
      aria-label="Tempo restante ate sexta-feira"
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
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/Countdown.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/Countdown.tsx src/components/__tests__/Countdown.test.tsx
git commit -m "feat(frontend): add Countdown component with real-time timer"
```

---

## Task 6: Implement LevelSelector Component (TDD)

**Files:**

- Create: `src/components/LevelSelector.tsx`
- Create: `src/components/__tests__/LevelSelector.test.tsx`

**Step 1: Write the failing tests**

Create `src/components/__tests__/LevelSelector.test.tsx`:

```tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LevelSelector } from '../LevelSelector';
import type { DesperationLevel } from '@/data/phrases';

describe('LevelSelector', () => {
  const mockOnChange = vi.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render three level buttons', () => {
    render(<LevelSelector currentLevel="medio" onChange={mockOnChange} />);

    expect(screen.getByRole('radio', { name: /suave/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /edio/i })).toBeInTheDocument();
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
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/components/__tests__/LevelSelector.test.tsx
```

Expected: FAIL

**Step 3: Implement the LevelSelector component**

Create `src/components/LevelSelector.tsx`:

```tsx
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
      aria-label="Nivel de desespero"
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
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/LevelSelector.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/LevelSelector.tsx src/components/__tests__/LevelSelector.test.tsx
git commit -m "feat(frontend): add LevelSelector component with radiogroup accessibility"
```

---

## Task 7: Implement ShareButtons Component (TDD)

**Files:**

- Create: `src/components/ShareButtons.tsx`
- Create: `src/components/__tests__/ShareButtons.test.tsx`

**Step 1: Write the failing tests**

Create `src/components/__tests__/ShareButtons.test.tsx`:

```tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ShareButtons } from '../ShareButtons';

describe('ShareButtons', () => {
  beforeEach(() => {
    // Mock clipboard API
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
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
    render(<ShareButtons />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      'https://sextafeirachegou.com.br',
    );
  });

  it('should show feedback text after copying', async () => {
    const user = userEvent.setup();
    render(<ShareButtons />);

    await user.click(screen.getByRole('button', { name: /copiar/i }));

    expect(screen.getByText(/copiado/i)).toBeInTheDocument();
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/components/__tests__/ShareButtons.test.tsx
```

Expected: FAIL

**Step 3: Implement the ShareButtons component**

Create `src/components/ShareButtons.tsx`:

```tsx
import { useState, useCallback } from 'react';
import { Twitter, MessageCircle, Copy, Check } from 'lucide-react';

const SITE_URL = 'https://sextafeirachegou.com.br';

const SHARE_TEXT = {
  twitter: 'E sexta? Descubra em: sextafeirachegou.com.br',
  whatsapp: 'Checando se ja e sexta... sextafeirachegou.com.br',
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
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/ShareButtons.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/ShareButtons.tsx src/components/__tests__/ShareButtons.test.tsx
git commit -m "feat(frontend): add ShareButtons component with Twitter, WhatsApp, and clipboard"
```

---

## Task 8: Implement FridayScreen Component (TDD)

**Files:**

- Create: `src/components/FridayScreen.tsx`
- Create: `src/components/__tests__/FridayScreen.test.tsx`

**Step 1: Write the failing tests**

Create `src/components/__tests__/FridayScreen.test.tsx`:

```tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FridayScreen } from '../FridayScreen';

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

// Mock window.matchMedia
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

describe('FridayScreen', () => {
  it('should render the headline', () => {
    render(<FridayScreen />);
    expect(screen.getByText(/sexta/i)).toBeInTheDocument();
  });

  it('should render a celebration phrase', () => {
    render(<FridayScreen />);
    // The component should show some text besides the headline
    const paragraph = screen.getByTestId('friday-phrase');
    expect(paragraph).toBeInTheDocument();
    expect(paragraph.textContent).not.toBe('');
  });

  it('should render share buttons', () => {
    render(<FridayScreen />);
    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
  });

  it('should have a festive gradient background', () => {
    render(<FridayScreen />);
    const container = screen.getByTestId('friday-screen');
    expect(container.className).toMatch(/gradient/);
  });

  it('should fire confetti when motion is not reduced', async () => {
    const confetti = (await import('canvas-confetti')).default;
    render(<FridayScreen />);
    expect(confetti).toHaveBeenCalled();
  });

  it('should NOT fire confetti when prefers-reduced-motion is set', async () => {
    const confetti = (await import('canvas-confetti')).default;
    vi.mocked(confetti).mockClear();

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(<FridayScreen />);
    expect(confetti).not.toHaveBeenCalled();
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/components/__tests__/FridayScreen.test.tsx
```

Expected: FAIL

**Step 3: Implement the FridayScreen component**

Create `src/components/FridayScreen.tsx`:

```tsx
import { useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { getRandomFridayPhrase } from '@/data/phrases';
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

  return (
    <div
      data-testid="friday-screen"
      className="flex h-screen w-full items-center justify-center bg-gradient-to-br from-green-600 to-blue-600 px-4"
    >
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl">
          E SEXTA!
        </h1>

        <p
          data-testid="friday-phrase"
          className="text-xl text-white opacity-90 sm:text-2xl md:text-3xl"
        >
          {phrase}
        </p>

        <ShareButtons />
      </div>
    </div>
  );
}
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/FridayScreen.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/FridayScreen.tsx src/components/__tests__/FridayScreen.test.tsx
git commit -m "feat(frontend): add FridayScreen with confetti celebration"
```

---

## Task 9: Implement NotFridayScreen Component (TDD)

**Files:**

- Create: `src/components/NotFridayScreen.tsx`
- Create: `src/components/__tests__/NotFridayScreen.test.tsx`

**Step 1: Write the failing tests**

Create `src/components/__tests__/NotFridayScreen.test.tsx`:

```tsx
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NotFridayScreen } from '../NotFridayScreen';

beforeEach(() => {
  // Mock matchMedia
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

  // Mock localStorage
  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
    clear: vi.fn(),
    length: 0,
    key: vi.fn(),
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('NotFridayScreen', () => {
  it('should render the headline', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(screen.getByText(/sexta/i)).toBeInTheDocument();
  });

  it('should render the countdown timer', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(screen.getByRole('timer')).toBeInTheDocument();
  });

  it('should render a desperation phrase', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    const phrase = screen.getByTestId('desperation-phrase');
    expect(phrase).toBeInTheDocument();
    expect(phrase.textContent).not.toBe('');
  });

  it('should render the level selector', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
  });

  it('should render share buttons', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    expect(
      screen.getByRole('button', { name: /twitter/i }),
    ).toBeInTheDocument();
  });

  it('should default to medio level', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    const medioButton = screen.getByRole('radio', { name: /edio/i });
    expect(medioButton).toHaveAttribute('aria-checked', 'true');
  });

  it('should change phrase when level changes', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<NotFridayScreen />);

    const existencialBtn = screen.getByRole('radio', {
      name: /existencial/i,
    });
    await user.click(existencialBtn);

    expect(existencialBtn).toHaveAttribute('aria-checked', 'true');
  });

  it('should save level to localStorage on change', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<NotFridayScreen />);

    await user.click(screen.getByRole('radio', { name: /existencial/i }));

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'desperationLevel',
      'existencial',
    );
  });

  it('should have dark background', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<NotFridayScreen />);
    const container = screen.getByTestId('not-friday-screen');
    expect(container.className).toMatch(/0a0a0a/);
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/components/__tests__/NotFridayScreen.test.tsx
```

Expected: FAIL

**Step 3: Implement the NotFridayScreen component**

Create `src/components/NotFridayScreen.tsx`:

```tsx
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
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl">
          NAO E SEXTA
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
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/NotFridayScreen.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/NotFridayScreen.tsx src/components/__tests__/NotFridayScreen.test.tsx
git commit -m "feat(frontend): add NotFridayScreen with countdown, phrases, and level selector"
```

---

## Task 10: Implement FridayApp Orchestrator (TDD)

**Files:**

- Create: `src/components/FridayApp.tsx`
- Create: `src/components/__tests__/FridayApp.test.tsx`

**Step 1: Write the failing tests**

Create `src/components/__tests__/FridayApp.test.tsx`:

```tsx
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FridayApp } from '../FridayApp';

// Mock canvas-confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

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

  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: vi.fn(),
    clear: vi.fn(),
    length: 0,
    key: vi.fn(),
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('FridayApp', () => {
  it('should render FridayScreen on Friday', () => {
    vi.useFakeTimers();
    // Friday 2026-02-27 12:00 UTC
    vi.setSystemTime(new Date('2026-02-27T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('friday-screen')).toBeInTheDocument();
  });

  it('should render NotFridayScreen on Monday', () => {
    vi.useFakeTimers();
    // Monday 2026-02-23 12:00 UTC
    vi.setSystemTime(new Date('2026-02-23T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('not-friday-screen')).toBeInTheDocument();
  });

  it('should render NotFridayScreen on Wednesday', () => {
    vi.useFakeTimers();
    // Wednesday 2026-02-25 12:00 UTC
    vi.setSystemTime(new Date('2026-02-25T12:00:00Z'));

    render(<FridayApp />);

    expect(screen.getByTestId('not-friday-screen')).toBeInTheDocument();
  });
});
```

**Step 2: Run tests to verify they fail**

```bash
pnpm vitest run src/components/__tests__/FridayApp.test.tsx
```

Expected: FAIL

**Step 3: Implement the FridayApp orchestrator**

Create `src/components/FridayApp.tsx`:

```tsx
import { isFriday } from '@/utils/time';
import { FridayScreen } from './FridayScreen';
import { NotFridayScreen } from './NotFridayScreen';

export function FridayApp() {
  return isFriday() ? <FridayScreen /> : <NotFridayScreen />;
}
```

**Step 4: Run tests to verify they pass**

```bash
pnpm vitest run src/components/__tests__/FridayApp.test.tsx
```

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/FridayApp.tsx src/components/__tests__/FridayApp.test.tsx
git commit -m "feat(frontend): add FridayApp orchestrator that routes to correct screen"
```

---

## Task 11: Wire FridayApp into index.astro

**Files:**

- Modify: `src/pages/index.astro`

**Step 1: Update index.astro**

Replace the contents of `src/pages/index.astro`:

```astro
---
import Layout from '../layouts/Layout.astro';
import { FridayApp } from '../components/FridayApp';
---

<Layout>
  <main role="main" aria-label="Sexta-feira Chegou?">
    <FridayApp client:load />
  </main>
  <noscript>
    <div
      class="flex h-screen w-full items-center justify-center bg-[#0a0a0a] px-4"
    >
      <div class="text-center space-y-4">
        <h1
          class="text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-9xl"
        >
          Sexta-feira Chegou?
        </h1>
        <p class="text-xl text-gray-400">Ative o JavaScript para descobrir!</p>
      </div>
    </div>
  </noscript>
  <footer
    class="fixed bottom-0 left-0 right-0 p-4 text-center text-xs text-gray-500 opacity-50"
  >
    sextafeirachegou.com.br
  </footer>
</Layout>
```

**Step 2: Verify build works**

```bash
pnpm build
```

Expected: Build succeeds with no errors

**Step 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat(frontend): wire FridayApp into index.astro with noscript fallback"
```

---

## Task 12: Add Favicon

**Files:**

- Create: `public/favicon.svg`

**Step 1: Create a simple emoji-based favicon**

Create `public/favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <text y="0.9em" font-size="90">🎉</text>
</svg>
```

**Step 2: Verify favicon is referenced in Layout.astro**

Already present: `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`

**Step 3: Verify build works**

```bash
pnpm build
```

Expected: Build succeeds

**Step 4: Commit**

```bash
git add public/favicon.svg
git commit -m "feat(assets): add party popper emoji favicon"
```

---

## Task 13: Update Layout for Correct Body Styling

**Files:**

- Modify: `src/layouts/Layout.astro`

**Step 1: Update body class**

The FridayScreen and NotFridayScreen handle their own backgrounds. The body should be a neutral base that doesn't conflict.

In `src/layouts/Layout.astro`, change the body class:

```html
<body class="min-h-screen bg-[#0a0a0a] text-white antialiased"></body>
```

to:

```html
<body class="min-h-screen text-white antialiased"></body>
```

The screens (FridayScreen and NotFridayScreen) set their own `h-screen` and background, so the body should be transparent.

**Step 2: Verify build**

```bash
pnpm build
```

Expected: Build succeeds

**Step 3: Commit**

```bash
git add src/layouts/Layout.astro
git commit -m "refactor(layout): remove background from body to let screens control it"
```

---

## Task 14: Run All Tests and Lint

**Files:** None (verification only)

**Step 1: Run all tests**

```bash
pnpm vitest run
```

Expected: ALL tests pass

**Step 2: Run lint**

```bash
pnpm lint
```

Expected: No errors (warnings are acceptable for tailwindcss plugin)

**Step 3: Run format check**

```bash
pnpm format:check
```

Expected: All files formatted. If not, run `pnpm format` then re-check.

**Step 4: Run build**

```bash
pnpm build
```

Expected: Build succeeds, no TypeScript errors

**Step 5: Fix any issues found, then commit**

If lint/format fixes were needed:

```bash
git add -A
git commit -m "style(frontend): fix lint and formatting issues"
```

---

## Task 15: Manual Dev Server Verification

**Files:** None (manual testing)

**Step 1: Start dev server**

```bash
pnpm dev
```

**Step 2: Open browser at localhost:4321**

Verify:

- [ ] If it's Friday in Sao Paulo: green gradient + "E SEXTA!" + confetti + celebration phrase + share buttons
- [ ] If it's NOT Friday: dark background + "NAO E SEXTA" + countdown updating every second + desperation phrase + level selector + share buttons
- [ ] Level selector changes phrase when clicked
- [ ] Level persists after page reload (localStorage)
- [ ] Twitter button opens share popup
- [ ] WhatsApp button opens share link
- [ ] Copy button copies URL and shows "Copiado!" feedback
- [ ] Responsive: check at 375px, 768px, 1024px widths
- [ ] Footer visible at bottom
- [ ] noscript content shows when JS is disabled
- [ ] Keyboard navigation works (Tab through buttons)

**Step 3: Stop dev server**

---

## Summary

| Task | Component       | Type        | Files                                        |
| ---- | --------------- | ----------- | -------------------------------------------- |
| 1    | Vitest Config   | config      | `vitest.config.ts`, `src/test/setup.ts`      |
| 2    | Time Utilities  | feature     | `src/utils/time.ts` + tests                  |
| 3    | Phrase Data     | feature     | `src/data/phrases.ts` + tests                |
| 4    | Dependencies    | config      | `package.json`                               |
| 5    | Countdown       | feature     | `src/components/Countdown.tsx` + tests       |
| 6    | LevelSelector   | feature     | `src/components/LevelSelector.tsx` + tests   |
| 7    | ShareButtons    | feature     | `src/components/ShareButtons.tsx` + tests    |
| 8    | FridayScreen    | feature     | `src/components/FridayScreen.tsx` + tests    |
| 9    | NotFridayScreen | feature     | `src/components/NotFridayScreen.tsx` + tests |
| 10   | FridayApp       | feature     | `src/components/FridayApp.tsx` + tests       |
| 11   | Wire to Astro   | integration | `src/pages/index.astro`                      |
| 12   | Favicon         | asset       | `public/favicon.svg`                         |
| 13   | Layout Polish   | refactor    | `src/layouts/Layout.astro`                   |
| 14   | Verification    | test        | (no files)                                   |
| 15   | Manual Testing  | test        | (no files)                                   |

**Total estimated tasks:** 15
**Approach:** TDD (Red-Green-Refactor) for all feature tasks (2-10)
**Commit strategy:** One commit per task for clean git history
