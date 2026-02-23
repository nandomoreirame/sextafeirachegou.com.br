# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**sextafeirachegou.com.br** is a Brazilian humor site that answers "is it Friday?" with drama. If it's Friday: confetti celebration with survival messages. If not: real-time countdown to Friday with desperation phrases at three intensity levels (Suave, Medio, Existencial). 100% in Brazilian Portuguese, focused on organic viralization through social sharing.

Production URL: https://sextafeirachegou.com.br

## Tech Stack

- **Framework:** Astro v5.17 with TypeScript
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin, CSS-first config with `@theme`)
- **Interactive Islands:** React (via `@astrojs/react`) for client-side interactive components
- **Animations:** Framer Motion + canvas-confetti (inside React islands)
- **Icons:** Lucide React
- **Fonts:** Inter (UI/headlines) + JetBrains Mono (countdown)
- **Hosting:** Firebase Hosting (static output, CDN global)
- **Analytics:** Google Analytics 4
- **State:** React Hooks + localStorage only (no Redux/Zustand)

## Commands

```bash
pnpm install          # Install dependencies
pnpm dev              # Start dev server (localhost:4321)
pnpm build            # Production build (static output to dist/)
pnpm preview          # Preview production build locally
pnpm test             # Run tests (Vitest)
pnpm test -- --run    # Run tests once (no watch)
pnpm astro add <pkg>  # Add Astro integration
firebase deploy       # Deploy to Firebase Hosting
```

## Architecture

This is a **single-page, static-first site** using Astro's islands architecture. Zero backend, zero database, zero authentication.

### Project Structure

```
src/
  pages/
    index.astro         # Main page (static shell)
  layouts/
    Layout.astro        # Base HTML layout (lang="pt-BR", fonts, meta tags)
  components/
    FridayScreen.tsx    # React island: celebration + confetti
    NotFridayScreen.tsx # React island: countdown + desperation phrases
    ShareButtons.tsx    # React island: Twitter, WhatsApp, Copy Link
    LevelSelector.tsx   # React island: desperation level pills
    Countdown.tsx       # React island: real-time countdown timer
  data/
    phrases.ts          # Static phrase banks (10 per level, 30 total)
  styles/
    global.css          # Tailwind import + @theme tokens
  utils/
    time.ts             # Timezone detection, countdown calculation
public/
  og-image.png          # OG image (1200x630px)
  favicon.svg           # Favicon
astro.config.mjs        # Astro config (react integration, tailwind vite plugin)
```

### Astro Islands Pattern

Astro renders static HTML by default (zero JS). Interactive parts are React "islands" hydrated on the client:

- **`client:load`**: Use for FridayScreen/NotFridayScreen (must be interactive immediately)
- **`client:idle`**: Use for ShareButtons, LevelSelector (can wait for browser idle)

Example in `index.astro`:

```astro
---
// Server-side: no JS shipped for this code
---

<Layout>
  <FridayApp client:load />
</Layout>
```

### Tailwind CSS v4 Setup

No `tailwind.config.js`. Configuration is CSS-first in `src/styles/global.css`:

```css
@import 'tailwindcss';

@theme {
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

Astro config uses the Vite plugin:

```js
// astro.config.mjs
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  integrations: [react()],
});
```

### Core Logic

Two conditional screens based on current day in **America/Sao_Paulo timezone** (always Brazil, not user's local timezone):

- **FridayScreen** (`isFriday === true`): Confetti animation + celebration phrase + share buttons
- **NotFridayScreen** (`isFriday === false`): Real-time countdown (days:hours:minutes:seconds) + desperation phrase based on selected level + share buttons

### Key State

- `desperationLevel`: Persisted in localStorage under key `desperationLevel`. Three values: `suave`, `medio`, `existencial`. Default: `medio`
- Countdown: Updates every second via `setInterval`, calculates time until next Friday 00:00 in Sao Paulo timezone

### Phrase System

30 phrases minimum (10 per desperation level) stored as static data in `src/data/phrases.ts`. Phrases containing `X` should be interpolated with days remaining. Random selection on each visit, avoid consecutive repeats.

### Sharing

Three share targets: Twitter (pre-filled text), WhatsApp (deep link), Copy Link (clipboard API with toast feedback). Use Web Share API on mobile when available as primary, fallback to individual buttons.

### OG Meta Tags

Static OG image (1200x630px) for social previews. Configured in `Layout.astro` head. Title and description for viral sharing on Twitter, WhatsApp, Discord, Slack.

## Design Decisions

- **Dark mode only** (no toggle in MVP). Background: `#0a0a0a` for not-Friday, green-to-blue gradient for Friday
- **Full viewport** (`100vh`): Everything above the fold, zero scroll needed
- **Mobile-first**: All sizes start mobile, scale up with `sm:` and `md:` breakpoints
- **Accessibility**: WCAG AA contrast (white on dark = 19.96:1), keyboard navigation, ARIA labels on interactive elements, `prefers-reduced-motion` disables confetti and animations
- **Performance targets**: FCP < 1s, LCP < 1.5s, TTI < 2s, bundle < 200KB, Lighthouse > 95

## Design Tokens (Tailwind)

| Element               | Tailwind Classes                                                             |
| --------------------- | ---------------------------------------------------------------------------- |
| Friday background     | `bg-gradient-to-br from-green-600 to-blue-600`                               |
| Not-Friday background | `bg-[#0a0a0a]`                                                               |
| Headline              | `text-5xl sm:text-7xl md:text-9xl font-extrabold tracking-tight`             |
| Countdown             | `font-mono text-3xl sm:text-5xl md:text-6xl font-bold text-gray-400`         |
| Desperation phrase    | `text-red-400` (not-Friday), `text-white opacity-90` (Friday)                |
| Share buttons         | Platform colors: Twitter `#1da1f2`, WhatsApp `#25d366`, Copy `gray-600`      |
| Level pills           | `rounded-full`, active: `bg-blue-500`, inactive: `bg-gray-800 text-gray-400` |

## Documentation

All product documentation lives in `docs/`:

| File                   | Content                                                           |
| ---------------------- | ----------------------------------------------------------------- |
| `BRIEF.md`             | Executive summary                                                 |
| `PRD.md`               | Full product requirements with user stories, features, edge cases |
| `MVP-SCOPE.md`         | What's in/out of MVP with rationale                               |
| `LANDING-PAGE-SPEC.md` | Page structure, layout wireframes, design tokens                  |
| `DESIGN-GUIDELINES.md` | Complete design system with component examples                    |

## Edge Cases to Handle

- **Timezone**: Always use `America/Sao_Paulo`, never user's local timezone
- **Friday midnight transition**: Friday is `getDay() === 5`, celebrate the entire day
- **Saturday/Sunday**: Easter egg messages (P1, not MVP)
- **localStorage blocked**: Wrap in try/catch, fallback to default level `medio`
- **JS disabled**: Astro renders static HTML by default; `<noscript>` for island fallbacks
- **Motion sickness**: Check `prefers-reduced-motion`, disable confetti and animations
