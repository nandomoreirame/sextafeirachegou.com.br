# sextafeirachegou.com.br - Landing Page Spec

> Especificação estrutural para landing page de alta conversão (SEM copy/textos)

**Data:** 23/02/2026
**Tipo:** [X] Product Launch | [ ] SaaS | [ ] Waitlist | [ ] Coming Soon
**Objetivo:** Engajamento imediato + compartilhamento social (viralização)

---

## 🎯 Objetivos da Landing Page

### Objetivo Principal

Fazer o visitante **imediatamente entender e se divertir com a resposta**, gerando compartilhamento orgânico.

### Métricas de Sucesso

| Métrica                 | Target          | Como Medir                      |
| ----------------------- | --------------- | ------------------------------- |
| Conversion rate (share) | 15%             | GA4 events (click share button) |
| Time on page            | 20s             | GA4                             |
| Bounce rate             | <60%            | GA4                             |
| Scroll depth            | 100% (one-page) | GA4 scroll tracking             |

---

## 📐 Princípios de Design

**Estilo Visual:**

- [x] Minimalista/Clean (Linear, Resend)
- [ ] Colorful/Playful (Notion, Canva)
- [x] Modern SaaS (Linear, Stripe)
- [x] Dark mode padrão

**Prioridades:**

1. **Clareza > Criatividade:** Visitante entende em 2 segundos o que é
2. **Mobile-First:** 60%+ do tráfego será mobile (compartilhamento social)
3. **Speed:** Load < 1s, zero bloqueios
4. **Viralização > Beleza:** Cada elemento facilita compartilhamento

**Referências Visuais:**

- isitchristmas.com (simplicidade viral)
- isitfriday.com (minimalismo)
- Linear (clean, dark mode)
- Raycast (hero dramático)

---

## 📄 Estrutura da Página

### Versão MVP (Single Page)

**IMPORTANTE:** Este não é um site multi-página. É uma **single-page experience** que muda conforme o dia da semana.

```
1. Full-Screen Response (dinâmico)
   - Se SEXTA: Tela de celebração
   - Se NÃO SEXTA: Tela de desespero

2. Footer Minimalista (fixo)
   - Créditos
   - Links sociais (opcional)
```

**Estimativa de scroll:** Zero. Tudo na viewport inicial (above the fold).

---

## 🧱 Seções Detalhadas

### 1. FULL-SCREEN RESPONSE (Principal)

**Objetivo:** Responder imediatamente "é sexta?" com drama visual.

**Comportamento Condicional:**

#### Caso A: É SEXTA (Sexta-feira)

**Elementos obrigatórios:**

1. **Headline:** "É SEXTA!" (enorme, dramático)
2. **Confetes:** Animação de celebração (canvas ou CSS)
3. **Frase de sobrevivência:** Mensagem aleatória inspiradora
4. **Botões de compartilhamento:** Twitter, WhatsApp, Copy Link
5. **Seletor de nível:** Discreto (não distrai)

**Layout:**

```
┌────────────────────────────────────┐
│   [Confetes animados no bg]       │
│                                    │
│        É SEXTA! 🎉                 │
│    [Tamanho gigante, centro]      │
│                                    │
│  "Você sobreviveu à semana!"      │
│    [Frase aleatória, menor]       │
│                                    │
│  [Twitter] [WhatsApp] [Copy Link] │
│    [Botões de compartilhamento]   │
│                                    │
│  [Suave | Médio | Existencial]    │
│    [Seletor discreto, canto]      │
└────────────────────────────────────┘
```

**Specs técnicas:**

- Height: 100vh (full viewport)
- Background: Gradiente festivo (#10b981 → #3b82f6 ou similar)
- Headline: 72-96px desktop, 48-64px mobile
- Confetes: canvas-confetti lib, 60fps
- Z-index: Confetes = 1, conteúdo = 10

---

#### Caso B: NÃO É SEXTA (Segunda a Quinta)

**Elementos obrigatórios:**

1. **Headline:** "NÃO É SEXTA" (grande, pesado)
2. **Countdown:** Dias/horas/minutos até sexta (atualiza em tempo real)
3. **Frase de desespero:** Mensagem aleatória baseada no nível
4. **Botões de compartilhamento:** Twitter, WhatsApp, Copy Link
5. **Seletor de nível:** Mais visível (parte da experiência)

**Layout:**

```
┌────────────────────────────────────┐
│                                    │
│       NÃO É SEXTA 😔               │
│    [Tamanho grande, centro]       │
│                                    │
│    Faltam 2 dias, 14h, 23min      │
│     [Countdown grande, monoespaço]│
│                                    │
│  "Ainda faltam X dias de agonia." │
│    [Frase de desespero, nível]    │
│                                    │
│  [Suave | Médio | Existencial]    │
│    [Pills, mudança instantânea]   │
│                                    │
│  [Twitter] [WhatsApp] [Copy Link] │
│    [Botões de compartilhamento]   │
└────────────────────────────────────┘
```

**Specs técnicas:**

- Height: 100vh
- Background: Escuro/sóbrio (#0a0a0a ou #18181b)
- Headline: 64-80px desktop, 40-56px mobile
- Countdown: Monospace font (JetBrains Mono), 48px desktop, 32px mobile
- Atualiza a cada segundo (JavaScript interval)

---

### 2. FOOTER MINIMALISTA (Fixo)

**Objetivo:** Créditos discretos, não distrai.

**Elementos:**

- Texto pequeno: "Feito com ☕ por [nome/link]" (opcional)
- Link GitHub (opcional)
- Link Twitter/X (opcional)

**Layout:**

```
┌────────────────────────────────────┐
│  Feito por @usuario | GitHub ↗    │
└────────────────────────────────────┘
```

**Specs técnicas:**

- Position: Absolute bottom ou fixed bottom
- Padding: 16px
- Font-size: 12px
- Opacity: 0.5 (discreto)
- Cor: gray-500

---

## 📱 Mobile Behavior

### Adaptações Principais

**Full-Screen Response:**

- Stack vertical automático (já é single column)
- Headline reduz font-size (48px → 32px)
- Countdown reduz font-size (32px → 24px)
- Botões de share: Full-width ou stack vertical
- Confetes: Menos partículas (performance)

**Seletor de Nível:**

- Pills maiores (min 44x44px touch target)
- Espaçamento maior entre opções (12px)

**Specs:**

- Breakpoint: 768px
- Touch targets: Min 44x44px
- Font-size: Min 16px (evita zoom iOS)
- Viewport: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">`

---

## 🎨 Design Tokens

### Cores

**É SEXTA (Celebração):**

```css
/* Light Mode (se implementar) */
--background-friday: linear-gradient(135deg, #10b981 0%, #3b82f6 100%);
--text-friday: #ffffff;

/* Dark Mode (padrão) */
--background-friday-dark: linear-gradient(135deg, #059669 0%, #2563eb 100%);
--text-friday-dark: #ffffff;
```

**NÃO É SEXTA (Desespero):**

```css
/* Dark Mode (padrão) */
--background-not-friday: #0a0a0a;
--text-not-friday: #ffffff;
--countdown-text: #a1a1a1;
--desperation-text: #f87171; /* Red-400 para ênfase */
```

**Botões:**

```css
/* Share buttons */
--button-twitter: #1da1f2;
--button-whatsapp: #25d366;
--button-copy: #6b7280; /* Gray-500 */
```

**Seletor de Nível:**

```css
--level-inactive: #27272a; /* Gray-800 */
--level-active: #3b82f6; /* Blue-500 */
--level-hover: #1e293b; /* Gray-900 */
```

### Typography

**Headings:**

```css
/* "É SEXTA!" / "NÃO É SEXTA" */
font-family: 'Inter', sans-serif;
font-size: 96px; /* desktop */
font-size: 48px; /* mobile */
font-weight: 800; /* Extra bold */
line-height: 1;
letter-spacing: -0.03em;
```

**Countdown:**

```css
font-family: 'JetBrains Mono', monospace;
font-size: 48px; /* desktop */
font-size: 32px; /* mobile */
font-weight: 700;
line-height: 1.2;
```

**Frases:**

```css
font-family: 'Inter', sans-serif;
font-size: 24px; /* desktop */
font-size: 18px; /* mobile */
font-weight: 400;
line-height: 1.5;
opacity: 0.9;
```

**Seletor de Nível:**

```css
font-size: 16px;
font-weight: 500;
```

### Spacing Scale

```
8px  → Pequeno espaçamento interno (pills)
16px → Espaçamento entre elementos próximos
24px → Espaçamento entre seções
32px → Espaçamento vertical grande
48px → Separação de grupos
```

### Border Radius

```css
--radius-sm: 8px; /* Botões */
--radius-md: 12px; /* Pills */
--radius-lg: 16px; /* Cards (se houver) */
--radius-full: 9999px; /* Pills de nível */
```

### Shadows

```css
/* Botões hover */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

/* Pills ativas */
box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
```

---

## ✅ Checklist Pré-Launch

### Conteúdo

- [x] Headline clara e dramática
- [x] Resposta imediata (< 2s load)
- [x] Frases aleatórias (não repetitivas)
- [x] Botões de share óbvios
- [x] Seletor de nível intuitivo

### Design

- [x] Mobile responsive (testado em 3+ dispositivos)
- [x] Hierarquia visual clara (headline > countdown > frase)
- [x] Espaçamento consistente
- [x] Contraste de texto adequado (WCAG AA)
- [x] Confetes não cobrem texto
- [x] Animações suaves (60fps)

### Técnico

- [x] Load time < 2s (Lighthouse)
- [x] Lighthouse score > 90
- [x] Meta tags (title, description, OG image)
- [x] Favicon configurado
- [x] Analytics configurado (GA4)
- [x] Botões de share funcionando
- [x] Countdown atualiza em tempo real
- [x] localStorage salva nível

### Conversão (Viralização)

- [x] Botões de share above the fold
- [x] OG image testada (Twitter, WhatsApp, Discord)
- [x] Copy do share atrativo
- [x] Link curto e memorável (sextafeirachegou.com.br)
- [x] Web Share API (mobile)

---

## 🔗 Assets Necessários

### Imagens

- [x] OG image (1200x630px) - Design dramático "É SEXTA?"
  - Versão 1: Celebração (se sexta)
  - Versão 2: Desespero (se não sexta)
  - **MVP:** Uma imagem estática universal
- [x] Favicon (16x16, 32x32, 192x192, 512x512)
- [x] Apple touch icon (180x180)

### Copy (Para implementação)

**Headlines:**

- "É SEXTA!" (sexta)
- "NÃO É SEXTA" (outros dias)

**CTAs:**

- Twitter: "Compartilhar"
- WhatsApp: "Compartilhar"
- Copy: "Copiar link"

**Seletor:**

- "😐 Suave"
- "😫 Médio"
- "💀 Existencial"

### Outros

- [x] Biblioteca canvas-confetti (instalada via npm)
- [x] Ícones de redes sociais (Lucide React ou SVG)

---

## 🎯 Hierarquia de CTAs

### CTA Primário (Main Goal)

**Ação:** Compartilhar

**Placement:**

- Abaixo da frase principal
- Centro da tela (mobile)
- Sempre visível (above the fold)

**Style:**

- Botões coloridos (Twitter blue, WhatsApp green, Copy gray)
- Hover: Lift (transform: translateY(-2px)) + shadow
- Size: 48px height desktop, 56px mobile

### CTA Secundário (Alternative Action)

**Ação:** Mudar nível de desespero

**Placement:**

- Canto inferior direito (desktop)
- Abaixo dos botões de share (mobile)

**Style:**

- Pills outline ou subtle background
- Active: Filled com primary color
- Size: 40px height

### CTA Terciário (Low Priority)

**Ação:** Links de crédito (GitHub, Twitter do autor)

**Placement:**

- Footer fixo, canto inferior

**Style:**

- Text link
- Opacity 0.5
- Hover: Opacity 1

---

## 🚀 Performance Targets

| Metric                   | Target  | Tool             |
| ------------------------ | ------- | ---------------- |
| First Contentful Paint   | < 1s    | Lighthouse       |
| Largest Contentful Paint | < 1.5s  | Lighthouse       |
| Time to Interactive      | < 2s    | Lighthouse       |
| Cumulative Layout Shift  | < 0.1   | Lighthouse       |
| Total page size          | < 200KB | DevTools Network |

**Optimization:**

- Fonts: Preload Inter + JetBrains Mono, subset apenas Latin
- Confetti: Lazy load (apenas se sexta)
- JS: Code split, defer non-critical
- CSS: Tailwind purge, critical inline
- Images: WebP, optimized OG image

---

## 📝 Notas de Implementação

### Estado Condicional (É SEXTA vs NÃO É SEXTA)

**Logic:**

```tsx
const isFriday =
  new Date().toLocaleString('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'long',
  }) === 'Friday';

return isFriday ? <FridayScreen /> : <NotFridayScreen />;
```

### Countdown em Tempo Real

**Logic:**

```tsx
const [timeToFriday, setTimeToFriday] = useState(calculateTimeToFriday());

useEffect(() => {
  const interval = setInterval(() => {
    setTimeToFriday(calculateTimeToFriday());
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

### Seletor de Nível

**Logic:**

```tsx
const [level, setLevel] = useState<'suave' | 'medio' | 'existencial'>('medio');

useEffect(() => {
  const saved = localStorage.getItem('desperationLevel');
  if (saved) setLevel(saved as any);
}, []);

const handleChange = (newLevel) => {
  setLevel(newLevel);
  localStorage.setItem('desperationLevel', newLevel);
};
```

### Compartilhamento

**Web Share API (mobile):**

```tsx
const handleShare = async () => {
  if (navigator.share) {
    await navigator.share({
      title: 'É Sexta?',
      text: 'Descubra se é sexta com drama:',
      url: 'https://sextafeirachegou.com.br',
    });
  } else {
    // Fallback: Copy to clipboard ou link direto
  }
};
```

---

**Última Atualização:** 23/02/2026
**Próxima Revisão:** Pré-launch

---

## 🎯 Resumo Visual

### É SEXTA (Sexta-feira)

```
╔═══════════════════════════════════╗
║   🎉 [Confetes animados] 🎉       ║
║                                   ║
║       É SEXTA!                    ║
║      [Gigante, bold]              ║
║                                   ║
║  "Você sobreviveu à semana!"      ║
║                                   ║
║  [🐦 Twitter] [💬 WhatsApp] [📋]  ║
║                                   ║
║  [😐 Suave | 😫 Médio | 💀 Exist]║
╚═══════════════════════════════════╝
```

### NÃO É SEXTA (Segunda a Quinta)

```
╔═══════════════════════════════════╗
║                                   ║
║      NÃO É SEXTA 😔               ║
║      [Grande, pesado]             ║
║                                   ║
║   Faltam 2 dias, 14:23:45         ║
║    [Countdown monoespaço]         ║
║                                   ║
║  "Ainda faltam X dias de agonia." ║
║                                   ║
║  [😐 Suave | 😫 Médio | 💀 Exist]║
║                                   ║
║  [🐦 Twitter] [💬 WhatsApp] [📋]  ║
╚═══════════════════════════════════╝
```

**Filosofia:** Zero distrações. Resposta imediata. Compartilhamento óbvio.
