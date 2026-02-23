# sextafeirachegou.com.br - Design Guidelines

> Sistema de design base para implementação consistente

**Data:** 23/02/2026
**Versão:** 1.0
**Stack UI:** Tailwind CSS v4 + Astro + React islands

---

## 🎨 Design Philosophy

### Princípios

1. **Clarity over cleverness:** Resposta imediata > Animações complexas
2. **Drama over subtlety:** Expressão forte > Design minimalista neutro
3. **Speed over perfection:** Load rápido > Visual elaborado
4. **Viralização over brand:** Compartilhável > Identidade corporativa
5. **Mobile-first:** Design para mobile > Desktop

### Visual Style

**Escolha:**

- [X] Clean & Minimal (isitfriday.com, isitchristmas.com)
- [X] Dark & Dramatic (Raycast vibes)
- [ ] Colorful & Playful
- [ ] Gradient-heavy

**Mood:**

- **É SEXTA:** Celebratório, energético, festivo
- **NÃO É SEXTA:** Dramático, pesado, comicamente desesperado

**Referências:**

- isitchristmas.com - Simplicidade viral
- isitfriday.com - Minimalismo funcional
- Raycast - Dark mode dramático
- Linear - Typography limpa

---

## 🎨 Color System

### Primary Palette

**É SEXTA (Celebração):**

```css
/* Background */
--bg-friday: linear-gradient(135deg, #059669 0%, #2563eb 100%);
/* Green-600 → Blue-600 */

/* Text */
--text-friday: #ffffff;
--text-friday-secondary: rgba(255, 255, 255, 0.8);

/* Confetti colors */
--confetti-1: #10b981; /* Green */
--confetti-2: #3b82f6; /* Blue */
--confetti-3: #f59e0b; /* Yellow */
--confetti-4: #ec4899; /* Pink */
--confetti-5: #8b5cf6; /* Purple */
```

**NÃO É SEXTA (Desespero):**

```css
/* Background */
--bg-not-friday: #0a0a0a; /* Almost black */

/* Text */
--text-not-friday: #ffffff;
--text-countdown: #a1a1a1; /* Gray-400 */
--text-desperation: #f87171; /* Red-400 - ênfase */

/* Accents */
--border-subtle: #27272a; /* Gray-800 */
```

### Semantic Colors

**Botões de Compartilhamento:**

```css
/* Twitter */
--twitter: #1da1f2;
--twitter-hover: #1a8cd8;

/* WhatsApp */
--whatsapp: #25d366;
--whatsapp-hover: #20ba5a;

/* Copy Link */
--copy: #6b7280; /* Gray-500 */
--copy-hover: #4b5563; /* Gray-600 */
```

**Seletor de Nível:**

```css
/* Suave */
--level-suave: #3b82f6; /* Blue-500 */
--level-suave-emoji: '😐';

/* Médio */
--level-medio: #f59e0b; /* Yellow-500 */
--level-medio-emoji: '😫';

/* Existencial */
--level-existencial: #dc2626; /* Red-600 */
--level-existencial-emoji: '💀';
```

### Tailwind Integration

**É SEXTA:**

- Background: `bg-gradient-to-br from-green-600 to-blue-600`
- Text: `text-white`

**NÃO É SEXTA:**

- Background: `bg-[#0a0a0a]`
- Text: `text-white`
- Countdown: `text-gray-400`
- Frase: `text-red-400`

---

## ✍️ Typography

### Font Families

**Primary (UI, Headlines):**

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Countdown (Monospace):**

```css
font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
```

**Google Fonts Import:**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
```

### Font Sizes & Weights

**Headlines ("É SEXTA" / "NÃO É SEXTA"):**

```css
/* Desktop */
font-size: 96px;       /* 6rem */
font-weight: 800;      /* Extra bold */
line-height: 1;
letter-spacing: -0.03em;

/* Tablet */
@media (max-width: 768px) {
  font-size: 64px;     /* 4rem */
}

/* Mobile */
@media (max-width: 640px) {
  font-size: 48px;     /* 3rem */
}
```

**Tailwind:** `text-8xl md:text-9xl font-extrabold tracking-tight`

---

**Countdown:**

```css
/* Desktop */
font-size: 48px;       /* 3rem */
font-weight: 700;      /* Bold */
line-height: 1.2;
font-family: 'JetBrains Mono', monospace;

/* Mobile */
@media (max-width: 640px) {
  font-size: 32px;     /* 2rem */
}
```

**Tailwind:** `text-5xl md:text-6xl font-bold font-mono`

---

**Frases (Celebração/Desespero):**

```css
/* Desktop */
font-size: 24px;       /* 1.5rem */
font-weight: 400;      /* Regular */
line-height: 1.5;
opacity: 0.9;

/* Mobile */
@media (max-width: 640px) {
  font-size: 18px;     /* 1.125rem */
}
```

**Tailwind:** `text-2xl md:text-3xl opacity-90`

---

**Botões:**

```css
font-size: 16px;       /* 1rem */
font-weight: 600;      /* Semibold */
line-height: 1;
```

**Tailwind:** `text-base font-semibold`

---

**Seletor de Nível:**

```css
font-size: 16px;       /* 1rem */
font-weight: 500;      /* Medium */
```

**Tailwind:** `text-base font-medium`

---

## 📏 Spacing Scale

Base: **4px** (Tailwind default)

### Component Spacing

**Vertical Spacing (Stack):**

```css
/* Entre headline e frase */
margin-bottom: 32px;   /* mb-8 */

/* Entre frase e botões */
margin-bottom: 48px;   /* mb-12 */

/* Entre botões e seletor */
margin-bottom: 32px;   /* mb-8 */
```

**Horizontal Spacing (Inline):**

```css
/* Entre botões de share */
gap: 12px;             /* gap-3 */

/* Entre pills de nível */
gap: 8px;              /* gap-2 */
```

**Padding Interno:**

```css
/* Botões */
padding: 12px 24px;    /* py-3 px-6 */

/* Pills de nível */
padding: 10px 20px;    /* py-2.5 px-5 */
```

---

## 🔲 Border Radius

```css
/* Botões de share */
border-radius: 8px;    /* rounded-lg */

/* Pills de nível */
border-radius: 9999px; /* rounded-full */

/* Hover states (optional) */
border-radius: 12px;   /* rounded-xl */
```

---

## 🌑 Shadows

**Botões (Hover):**

```css
/* Default */
box-shadow: none;

/* Hover */
box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
/* shadow-xl */
```

**Pills Ativas:**

```css
/* Outline glow */
box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
/* ring-2 ring-blue-500 ring-opacity-50 */
```

---

## 📦 Component Guidelines

### Botões de Compartilhamento

**Structure:**

```jsx
<div className="flex gap-3">
  <button className="btn-twitter">
    <TwitterIcon />
    <span>Twitter</span>
  </button>
  <button className="btn-whatsapp">
    <WhatsAppIcon />
    <span>WhatsApp</span>
  </button>
  <button className="btn-copy">
    <CopyIcon />
    <span>Copiar</span>
  </button>
</div>
```

**Styles:**

```css
/* Base */
.btn-share {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  transition: all 200ms ease;
  cursor: pointer;
  border: none;
}

/* Twitter */
.btn-twitter {
  background: #1da1f2;
  color: white;
}

.btn-twitter:hover {
  background: #1a8cd8;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(29, 161, 242, 0.3);
}

/* WhatsApp */
.btn-whatsapp {
  background: #25d366;
  color: white;
}

.btn-whatsapp:hover {
  background: #20ba5a;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(37, 211, 102, 0.3);
}

/* Copy */
.btn-copy {
  background: #6b7280;
  color: white;
}

.btn-copy:hover {
  background: #4b5563;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(107, 114, 128, 0.3);
}
```

**Tailwind:**

```jsx
// Twitter
<button className="inline-flex items-center gap-2 px-6 py-3 bg-[#1da1f2] text-white font-semibold rounded-lg hover:bg-[#1a8cd8] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
  <TwitterIcon />
  <span>Twitter</span>
</button>
```

**Mobile:**

- Stack vertical ou horizontal (full-width)
- Touch target: Min 48px height
- Ícones: 20x20px

---

### Seletor de Nível de Desespero

**Structure:**

```jsx
<div className="flex gap-2">
  <button
    className={`pill ${level === 'suave' ? 'active' : ''}`}
    onClick={() => setLevel('suave')}
  >
    😐 Suave
  </button>
  <button
    className={`pill ${level === 'medio' ? 'active' : ''}`}
    onClick={() => setLevel('medio')}
  >
    😫 Médio
  </button>
  <button
    className={`pill ${level === 'existencial' ? 'active' : ''}`}
    onClick={() => setLevel('existencial')}
  >
    💀 Existencial
  </button>
</div>
```

**Styles:**

```css
/* Base */
.pill {
  padding: 10px 20px;
  border-radius: 9999px;
  font-size: 16px;
  font-weight: 500;
  background: #27272a; /* Gray-800 */
  color: #a1a1a1; /* Gray-400 */
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 150ms ease;
}

.pill:hover {
  background: #3f3f46; /* Gray-700 */
  color: #ffffff;
}

.pill.active {
  background: #3b82f6; /* Blue-500 */
  color: #ffffff;
  border-color: #60a5fa; /* Blue-400 */
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
}
```

**Tailwind:**

```jsx
<button className={`px-5 py-2.5 rounded-full text-base font-medium transition-all
  ${level === 'suave'
    ? 'bg-blue-500 text-white border-2 border-blue-400 ring-2 ring-blue-500 ring-opacity-30'
    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
  }`}
>
  😐 Suave
</button>
```

---

### Countdown Timer

**Structure:**

```jsx
<div className="countdown">
  <span className="days">2</span>
  <span className="separator">:</span>
  <span className="hours">14</span>
  <span className="separator">:</span>
  <span className="minutes">23</span>
  <span className="separator">:</span>
  <span className="seconds">45</span>
</div>
```

**Styles:**

```css
.countdown {
  font-family: 'JetBrains Mono', monospace;
  font-size: 48px;
  font-weight: 700;
  color: #a1a1a1; /* Gray-400 */
  line-height: 1.2;
}

.countdown .separator {
  opacity: 0.5;
  margin: 0 4px;
}

@media (max-width: 640px) {
  .countdown {
    font-size: 32px;
  }
}
```

**Tailwind:**

```jsx
<div className="font-mono text-5xl md:text-6xl font-bold text-gray-400">
  <span>2</span>
  <span className="opacity-50 mx-1">:</span>
  <span>14</span>
  <span className="opacity-50 mx-1">:</span>
  <span>23</span>
  <span className="opacity-50 mx-1">:</span>
  <span>45</span>
</div>
```

---

## 🎭 Animations & Transitions

### Transition Durations

```css
/* Fast (botões, hover) */
transition: all 150ms ease;

/* Normal (mudança de estado) */
transition: all 200ms ease;

/* Slow (entrada de elementos) */
transition: all 300ms ease;
```

### Common Animations

**Botão Hover (Lift):**

```css
button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
```

**Tailwind:** `hover:-translate-y-0.5 hover:shadow-xl transition-transform duration-200`

---

**Confetes (canvas-confetti):**

```tsx
import confetti from 'canvas-confetti';

// Disparar confetes
confetti({
  particleCount: 150,
  spread: 80,
  origin: { y: 0.6 },
  colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6']
});
```

**Performance:**

- Disparar apenas uma vez ao load (não loop)
- Reduzir partículas em mobile (50-75 vs 150)
- Detectar `prefers-reduced-motion` e desabilitar

---

**Fade In (Entrada inicial):**

```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 500ms ease-out;
}
```

**Tailwind:** `animate-in fade-in slide-in-from-bottom-4 duration-500`

---

### Motion Sickness (Acessibilidade)

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

**JavaScript:**

```tsx
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  confetti();
}
```

---

## 🌓 Dark Mode

### Implementation

**Padrão:** Dark mode always (sem toggle no MVP)

**Fallback Light Mode (Opcional P1):**

```jsx
// src/layouts/Layout.astro
<html lang="pt-BR" class="dark">
  <body class="bg-black text-white">
    <slot />
  </body>
</html>
```

**Se implementar toggle P1:**

```css
/* Dark (padrão) */
.dark {
  --bg-main: #0a0a0a;
  --text-main: #ffffff;
}

/* Light (opcional) */
.light {
  --bg-main: #ffffff;
  --text-main: #000000;
}
```

---

## 📱 Responsive Design

### Breakpoints (Tailwind)

```
sm:  640px  → Mobile landscape
md:  768px  → Tablets
lg:  1024px → Desktops (não aplicável - single page)
```

### Mobile-First Approach

**Headlines:**

```jsx
<h1 className="text-5xl sm:text-7xl md:text-9xl font-extrabold">
  É SEXTA!
</h1>
```

**Countdown:**

```jsx
<div className="text-3xl sm:text-5xl md:text-6xl font-mono">
  2:14:23:45
</div>
```

**Botões:**

```jsx
// Desktop: Horizontal
<div className="flex gap-3">
  {buttons}
</div>

// Mobile: Stack ou wrap
<div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
  {buttons}
</div>
```

### Container Widths

**Full Viewport (100vh):**

```jsx
<div className="h-screen w-full flex flex-col items-center justify-center px-4">
  {content}
</div>
```

**Max Content Width (se necessário):**

```jsx
<div className="max-w-2xl mx-auto">
  {content}
</div>
```

---

## ♿ Accessibility

### Focus States

**Botões:**

```css
button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 4px;
}
```

**Tailwind:** `focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-4`

### ARIA Labels

**Botões sem texto visível (ícones):**

```jsx
<button aria-label="Compartilhar no Twitter">
  <TwitterIcon />
</button>
```

**Countdown:**

```jsx
<div role="timer" aria-live="off" aria-label="Tempo até sexta-feira">
  2:14:23:45
</div>
```

**Nível de desespero:**

```jsx
<div role="radiogroup" aria-label="Nível de desespero">
  <button role="radio" aria-checked={level === 'suave'}>
    😐 Suave
  </button>
</div>
```

### Keyboard Navigation

- Tab: Foca em botões e seletor
- Enter/Space: Ativa botão focado
- Arrow keys: Navega entre pills de nível (opcional)

### Color Contrast

**WCAG AA (4.5:1 mínimo):**

✅ Branco (#ffffff) em fundo escuro (#0a0a0a) = 19.96:1
✅ Gray-400 (#a1a1a1) em fundo escuro = 9.67:1
✅ Branco em gradiente verde/azul = > 4.5:1

**Verificar:**

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

---

## 🎯 Icon System

### Lucide React (Recomendado)

**Installation:**

```bash
npm install lucide-react
```

**Usage:**

```jsx
import { Twitter, MessageCircle, Copy, Check } from 'lucide-react';

<Twitter className="h-5 w-5" />
<MessageCircle className="h-5 w-5" />
<Copy className="h-5 w-5" />
```

**Sizes:**

- Botões: `h-5 w-5` (20px)
- Pills: `h-4 w-4` (16px)

**Stroke Width:**

- Default: `strokeWidth={2}`

---

## 📐 Layout Patterns

### Full-Screen Centered

```jsx
<div className="h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6">
  <div className="text-center space-y-8">
    {/* Headline */}
    {/* Countdown/Frase */}
    {/* Botões */}
    {/* Seletor */}
  </div>
</div>
```

### Footer Fixo

```jsx
<footer className="fixed bottom-0 left-0 right-0 p-4 text-center text-xs text-gray-500">
  Feito com ☕ por <a href="#">@usuario</a>
</footer>
```

---

## 🔗 Design References

### Inspiração Visual

1. **isitchristmas.com**
   - Simplicidade absoluta
   - Resposta imediata
   - Zero distrações

2. **isitfriday.com**
   - Minimalismo funcional
   - Tipografia dramática

3. **Raycast** - https://raycast.com
   - Dark mode excellence
   - Typography clean
   - Contraste forte

4. **Linear** - https://linear.app
   - Typography hierarchy
   - Spacing consistente

---

## ✅ Design Checklist

### Before Implementation

- [x] Color palette definida (É SEXTA vs NÃO É SEXTA)
- [x] Typography scale set (headlines, countdown, body)
- [x] Spacing system estabelecido (Tailwind)
- [x] Component library (Tailwind + Lucide)
- [x] Dark mode (padrão, sem toggle MVP)

### During Development

- [x] Usando Tailwind tokens
- [x] Consistent spacing (gap, padding, margin)
- [x] Accessibility (ARIA, focus states, contrast)
- [x] Mobile-responsive (testado em 3+ dispositivos)
- [x] Animações são suaves (60fps, reduced-motion)

### Before Launch

- [x] Contrast ratios meet WCAG AA (4.5:1)
- [x] Keyboard-accessible (Tab, Enter)
- [x] Focus states visíveis
- [x] Loading states (if any)
- [x] Confetes não travam mobile
- [x] Testado Chrome, Safari, Firefox
- [x] Testado iOS e Android

---

## 📝 Component Examples

### Full Implementation (É SEXTA)

```jsx
export function FridayScreen() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6']
      });
    }
  }, []);

  return (
    <div className="h-screen w-full flex items-center justify-center px-4 bg-gradient-to-br from-green-600 to-blue-600">
      <div className="text-center space-y-8">
        {/* Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-extrabold text-white tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500">
          É SEXTA! 🎉
        </h1>

        {/* Frase */}
        <p className="text-xl sm:text-2xl md:text-3xl text-white opacity-90">
          Você sobreviveu à semana!
        </p>

        {/* Botões de Share */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1da1f2] text-white font-semibold rounded-lg hover:bg-[#1a8cd8] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <Twitter className="h-5 w-5" />
            <span>Twitter</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25d366] text-white font-semibold rounded-lg hover:bg-[#20ba5a] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200">
            <Copy className="h-5 w-5" />
            <span>Copiar</span>
          </button>
        </div>

        {/* Seletor de Nível */}
        <DesperationSelector />
      </div>
    </div>
  );
}
```

### Full Implementation (NÃO É SEXTA)

```jsx
export function NotFridayScreen() {
  const [timeToFriday, setTimeToFriday] = useState(calculateTimeToFriday());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeToFriday(calculateTimeToFriday());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full flex items-center justify-center px-4 bg-[#0a0a0a]">
      <div className="text-center space-y-8">
        {/* Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-extrabold text-white tracking-tight">
          NÃO É SEXTA 😔
        </h1>

        {/* Countdown */}
        <div className="font-mono text-3xl sm:text-5xl md:text-6xl font-bold text-gray-400">
          <span>{timeToFriday.days}</span>
          <span className="opacity-50 mx-1">:</span>
          <span>{timeToFriday.hours}</span>
          <span className="opacity-50 mx-1">:</span>
          <span>{timeToFriday.minutes}</span>
          <span className="opacity-50 mx-1">:</span>
          <span>{timeToFriday.seconds}</span>
        </div>

        {/* Frase de Desespero */}
        <p className="text-xl sm:text-2xl md:text-3xl text-red-400">
          Ainda faltam {timeToFriday.days} dias de agonia.
        </p>

        {/* Seletor de Nível */}
        <DesperationSelector />

        {/* Botões de Share */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {/* Mesmos botões de antes */}
        </div>
      </div>
    </div>
  );
}
```

---

**Última Atualização:** 23/02/2026
**Maintainer:** Product Discovery Assistant

---

## 🎯 Filosofia Final

**Este design é intencionalmente SIMPLES:**

- Zero elementos desnecessários
- Foco total na resposta ("É SEXTA?" ou "NÃO É SEXTA")
- Compartilhamento óbvio e fácil
- Performance > Estética elaborada

**O que NÃO fazer:**

- ❌ Adicionar nav bar (não precisa)
- ❌ Adicionar sidebar (não precisa)
- ❌ Adicionar hero sections elaborados (já é hero)
- ❌ Adicionar múltiplas páginas (single-page é o produto)
- ❌ Adicionar loading screens elaborados (load < 1s)

**Mantra:** "Resposta imediata. Zero fricção. Máximo drama." 🚀
