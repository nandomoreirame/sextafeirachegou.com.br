# sextafeirachegou.com.br - PRD (Product Requirements Document)

> Especificação técnica completa para implementação

**Autor:** Product Discovery Assistant
**Data:** 23/02/2026
**Versão:** 1.0
**Status:** ✅ Approved

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [User Personas](#user-personas)
3. [User Stories](#user-stories)
4. [Features & Requirements](#features--requirements)
5. [Technical Stack](#technical-stack)
6. [User Flows](#user-flows)
7. [Non-Functional Requirements](#non-functional-requirements)
8. [Integrations](#integrations)
9. [Edge Cases](#edge-cases)
10. [Success Metrics](#success-metrics)

---

## 🎯 Overview

### Vision

> "Criar o destino oficial da internet brasileira para responder a pergunta mais importante da semana: É SEXTA?"

### Problem Statement

**O que está acontecendo:**
Trabalhadores brasileiros sofrem com a semana de trabalho e culturalmente celebram a sexta-feira como o dia de alívio. Atualmente, expressam isso através de memes esporádicos, mas não existe um "lugar oficial" para checar se é sexta com personalidade.

**Quem é afetado:**
Qualquer trabalhador brasileiro (CLT, PJ, remoto, presencial) que trabalha segunda a sexta.

**Custo de não resolver:**
Ansiedade semanal não tem uma válvula de escape leve e divertida. Oportunidade de criar algo viral e memorável é perdida.

**Como resolvem hoje:**
Memes no Twitter/Instagram, calendários manuais, ou simplesmente perguntam para colegas "que dia é hoje?".

### Goals

O que significa sucesso para este projeto?

- [x] **Goal 1: Viralização orgânica**
      → **Métrica:** Visitas únicas por semana | **Target:** 10.000 em 3 meses

- [x] **Goal 2: Alto engajamento**
      → **Métrica:** Tempo médio na página | **Target:** > 20 segundos

- [x] **Goal 3: Compartilhamento social**
      → **Métrica:** Taxa de compartilhamento | **Target:** > 15%

### Non-Goals (Out of Scope)

O que NÃO estamos tentando fazer nesta versão:

- ❌ Detecção de feriados nacionais/regionais - Complexidade desnecessária, foco em sexta apenas
- ❌ Sistema de usuários ou login - Sem necessidade de autenticação
- ❌ Backend com database - Tudo client-side, zero infraestrutura
- ❌ Monetização (ads, premium, merch) - Validar tração primeiro
- ❌ Multi-idioma - Público exclusivamente brasileiro
- ❌ Integração com Slack/Discord bots - Feature futura se houver demanda

---

## 👤 User Personas

### Persona 1: Carlos - O Trabalhador CLT Cansado

**Quem é:**

- **Nome:** Carlos Silva
- **Idade:** 28 anos
- **Cargo:** Analista de TI
- **Contexto:** Trabalha em empresa média, escritório híbrido (3x presencial, 2x remoto)

**Background:**
Carlos trabalha 40h/semana em um escritório corporativo. Ama o que faz, mas a rotina é desgastante. Sexta-feira é o dia que ele mais espera - não pelo trabalho, mas pela liberdade do fim de semana. Participa ativamente de grupos de trabalho no Slack e Discord.

**Dor Principal:**
A semana parece não acabar nunca. Ele perde a noção dos dias quando trabalha remoto.

**Objetivos:**

- Rir da própria situação de trabalho
- Compartilhar memes relacionados a trabalho com colegas
- Ter algo leve e engraçado para quebrar o clima pesado da semana

**Frustrações:**

- Calendários são chatos e funcionais demais
- Memes de sexta no Twitter são efêmeros e inconsistentes
- Não existe uma "fonte oficial" de verificação de sexta

**Tech Savviness:**
[X] High - Usa Slack, Discord, Twitter, Reddit, extensões de navegador

**Quote:**

> "Eu literalmente perco a noção de que dia é quando trabalho de casa. Preciso de algo que me diga com drama se é sexta ou não."

---

### Persona 2: Juliana - A Freelancer Remota

**Quem é:**

- **Nome:** Juliana Oliveira
- **Idade:** 32 anos
- **Cargo:** Designer Freelancer
- **Contexto:** Trabalha 100% remoto, home office

**Background:**
Juliana trabalha por conta própria há 3 anos. Seus dias se misturam - não tem rotina fixa de segunda a sexta como em CLT, mas culturalmente ainda vive o "espírito de sexta-feira". Usa redes sociais ativamente para networking e descontração.

**Dor Principal:**
Trabalhar sozinha em casa é isolante. Ela sente falta da camaradagem de escritório, especialmente de compartilhar a alegria coletiva de sexta-feira.

**Objetivos:**

- Sentir conexão com outros trabalhadores mesmo isolada
- Ter um ritual semanal leve e divertido
- Compartilhar algo engraçado no Instagram/Twitter

**Frustrações:**

- Sensação de solidão trabalhando sozinha
- Falta de "rituais" de escritório (happy hour de sexta, etc)
- Dificuldade em desligar mentalmente do trabalho

**Tech Savviness:**
[X] High - Usa Instagram, Twitter, LinkedIn, Notion, Figma

**Quote:**

> "Mesmo trabalhando sozinha, sexta-feira ainda tem um significado. Preciso celebrar isso de alguma forma."

---

## 📖 User Stories

> Formato: "Como [persona], quero [ação] para [benefício]"

### Persona 1: Carlos (CLT)

#### Core Stories (Must-Have)

- [x] Como Carlos, quero acessar o site e imediatamente ver se é sexta para não precisar checar calendário
  - **Critérios de aceitação:**
    - [x] Resposta clara e dramática visível em < 2s
    - [x] Não preciso rolar a página para ver a resposta
    - [x] Funciona no desktop e mobile

- [x] Como Carlos, quero ver frases de desespero quando NÃO é sexta para rir da minha própria situação
  - **Critérios de aceitação:**
    - [x] Frase muda a cada acesso (não repetitiva)
    - [x] Tom de humor brasileiro (não genérico)
    - [x] Countdown claro de quantos dias/horas faltam

- [x] Como Carlos, quero escolher meu "nível de desespero" para personalizar o humor
  - **Critérios de aceitação:**
    - [x] Seletor simples (3 opções: suave, médio, existencial)
    - [x] Escolha é salva localmente (não preciso escolher toda vez)
    - [x] Frases mudam conforme o nível escolhido

- [x] Como Carlos, quero compartilhar facilmente no Slack/Discord/Twitter para meus colegas rirem também
  - **Critérios de aceitação:**
    - [x] Botões de share visíveis
    - [x] Link copiado facilmente
    - [x] Preview (OG image) mostra a resposta do dia

#### Secondary Stories (Should-Have)

- [ ] Como Carlos, quero ver easter eggs especiais se acessar no sábado/domingo para ter uma surpresa
  - **Critérios de aceitação:**
    - [ ] Mensagem diferente para fim de semana
    - [ ] Tom de "você já sobreviveu" ou "aproveite"

#### Future Stories (Could-Have)

- [ ] Como Carlos, quero ver quantas sextas eu já "sobrevivi" para gamificar a experiência
  - **Critérios de aceitação:**
    - [ ] Contador salvo no localStorage
    - [ ] Badges/milestones opcionais

---

### Persona 2: Juliana (Freelancer)

#### Core Stories (Must-Have)

- [x] Como Juliana, quero uma experiência visual bonita e compartilhável no Instagram para engajar minha rede
  - **Critérios de aceitação:**
    - [x] Design moderno e limpo
    - [x] Funciona perfeitamente no mobile (Instagram stories)
    - [x] OG image bonita para compartilhamento

- [x] Como Juliana, quero sentir conexão com outros trabalhadores para aliviar sensação de solidão
  - **Critérios de aceitação:**
    - [x] Tom de "nós" vs "você" (coletivo)
    - [x] Frases que reconhecem a dor compartilhada

---

## ⚙️ Features & Requirements

### Feature 1: Detecção Automática do Dia da Semana

**Descrição:**
Sistema client-side que detecta o dia da semana atual no timezone de Brasília e mostra a tela correspondente ("É SEXTA" ou "NÃO É SEXTA").

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero acessar o site e imediatamente ver se é sexta para não precisar checar calendário.

**Functional Requirements:**

| ID   | Requirement                                | Priority | Notes                                      |
| ---- | ------------------------------------------ | -------- | ------------------------------------------ |
| F1.1 | Detectar dia da semana atual               | P0       | Usar `new Date().getDay()` com timezone BR |
| F1.2 | Renderizar tela "É SEXTA" se sexta         | P0       | Componente dedicado                        |
| F1.3 | Renderizar tela "NÃO É SEXTA" se outro dia | P0       | Componente dedicado                        |
| F1.4 | Timezone sempre Brasil (GMT-3)             | P0       | Usar Intl.DateTimeFormat ou lib            |
| F1.5 | Sem reload, detecção instantânea           | P0       | Client-side rendering                      |

**Critérios de Aceitação:**

- [x] Detecção funciona corretamente para todos os 7 dias
- [x] Timezone considera horário de Brasília (não local do usuário)
- [x] Resposta aparece em < 2 segundos
- [x] Funciona offline após primeiro load (PWA)

**UI/UX Requirements:**

- Full-screen experience (ocupar viewport inteiro)
- Sem distrações (sem nav, sem sidebar)
- Mobile-first design
- Loading state sutil (se necessário)

---

### Feature 2: Tela "É SEXTA!" (Celebração)

**Descrição:**
Tela de celebração mostrada quando é sexta-feira, com animações de confetes e mensagens de sobrevivência.

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero uma celebração visual quando for sexta para me sentir recompensado por ter sobrevivido à semana.

**Functional Requirements:**

| ID   | Requirement                            | Priority | Notes                             |
| ---- | -------------------------------------- | -------- | --------------------------------- |
| F2.1 | Animação de confetes                   | P0       | CSS ou lib leve (canvas-confetti) |
| F2.2 | Headline "É SEXTA!" grande e dramática | P0       | Typography hero                   |
| F2.3 | Frase de sobrevivência aleatória       | P0       | Min 5 frases, escolha random      |
| F2.4 | Botão de compartilhamento              | P0       | Twitter, WhatsApp, Copy Link      |
| F2.5 | Mensagem de encorajamento              | P1       | "Você sobreviveu à semana!"       |

**Critérios de Aceitação:**

- [x] Confetes aparecem imediatamente ao load
- [x] Frase muda a cada refresh/visita
- [x] Animação é suave (60fps) em mobile
- [x] Não trava navegador (performance)

**UI/UX Requirements:**

- Background festivo (gradiente ou cor vibrante)
- Confetes não cobrem texto (z-index adequado)
- CTA de compartilhamento visível
- Emoji de celebração (🎉, 🥳, etc)

**Banco de Frases (Exemplos):**

1. "FINALMENTE! Você sobreviveu à semana!"
2. "É SEXTA! O fim de semana está aqui!"
3. "Parabéns por ter chegado vivo até aqui!"
4. "É SEXTA, MEU CONSAGRADO!"
5. "Agora você pode desligar o despertador sem culpa!"

---

### Feature 3: Tela "NÃO É SEXTA" (Desespero)

**Descrição:**
Tela mostrada em qualquer dia que não seja sexta, com countdown até sexta e frases de desespero baseadas no nível escolhido pelo usuário.

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero ver quantos dias faltam para sexta com frases dramáticas para rir da minha situação.

**Functional Requirements:**

| ID   | Requirement                    | Priority | Notes                     |
| ---- | ------------------------------ | -------- | ------------------------- |
| F3.1 | Headline "NÃO É SEXTA" clara   | P0       | Typography                |
| F3.2 | Countdown até próxima sexta    | P0       | Dias, horas, minutos      |
| F3.3 | Frase de desespero aleatória   | P0       | Varia por nível escolhido |
| F3.4 | Seletor de nível de desespero  | P0       | Suave, Médio, Existencial |
| F3.5 | Salvar escolha no localStorage | P0       | Persiste entre visitas    |

**Critérios de Aceitação:**

- [x] Countdown atualiza em tempo real (a cada segundo)
- [x] Frase muda conforme nível de desespero
- [x] Frase aleatória a cada visita (não repetitiva)
- [x] Seletor é intuitivo (radio buttons ou pills)

**UI/UX Requirements:**

- Background sóbrio/escuro (contraste com "É SEXTA")
- Countdown grande e legível
- Seletor de nível discreto mas acessível
- Emoji correspondente ao nível (😐, 😫, 💀)

**Banco de Frases por Nível:**

**Suave (10 frases):**

1. "Calma, faltam apenas X dias para sexta."
2. "Não é sexta ainda, mas você consegue."
3. "A semana está caminhando, tenha paciência."
4. "Falta um pouco, mas logo chega."
5. "Não desanime, sexta está chegando."
6. "Respire fundo, logo é sexta."
7. "Um dia de cada vez, você consegue."
8. "A sexta está no horizonte."
9. "Ainda não, mas em breve."
10. "Só mais alguns dias."

**Médio (10 frases):**

1. "Ainda não é sexta. Respira."
2. "Infelizmente, ainda faltam X dias."
3. "Sério? Você achou que já era sexta?"
4. "NÃO. Ainda faltam X dias de sofrimento."
5. "A semana está demorando demais, né?"
6. "Nem na metade ainda. Força."
7. "Você aguenta mais X dias... eu acho."
8. "Segunda de novo? Ah não, pera... ainda não é sexta."
9. "Sexta-feira está longe, meu amigo."
10. "Aguenta firme, falta bastante coisa."

**Existencial (10 frases):**

1. "NÃO. E você sabe disso."
2. "Nem tenta. Faltam X dias de agonia."
3. "Sexta? HAHAHAHA. Faltam X dias."
4. "O tempo é uma ilusão. Mas sim, ainda faltam X dias."
5. "Você realmente achou que seria fácil?"
6. "A vida é dor. Faltam X dias."
7. "Abandone toda esperança. Ainda não é sexta."
8. "Por que você está checando? Obviamente não é."
9. "O vazio existencial continua por X dias."
10. "Você já sabe a resposta. Por que insiste?"

---

### Feature 4: Seletor de Nível de Desespero

**Descrição:**
Interface para o usuário escolher entre 3 níveis de humor: Suave, Médio, Existencial. A escolha altera as frases exibidas.

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero escolher o tom de humor para que as frases combinem com meu estado de espírito.

**Functional Requirements:**

| ID   | Requirement                                | Priority | Notes                     |
| ---- | ------------------------------------------ | -------- | ------------------------- |
| F4.1 | 3 opções: Suave, Médio, Existencial        | P0       | Radio buttons ou pills    |
| F4.2 | Salvar no localStorage                     | P0       | Chave: `desperationLevel` |
| F4.3 | Carregar automaticamente na próxima visita | P0       | Default: Médio            |
| F4.4 | Atualizar frase imediatamente ao mudar     | P0       | Sem reload de página      |
| F4.5 | Visual claro de qual está selecionado      | P0       | Estado ativo              |

**Critérios de Aceitação:**

- [x] Mudança reflete imediatamente na frase
- [x] Escolha persiste entre sessões
- [x] Interface intuitiva (não precisa explicar)
- [x] Funciona em mobile (touch-friendly)

**UI/UX Requirements:**

- Localização: Canto superior direito ou inferior da tela
- Tamanho: Min 44x44px (touch target)
- Labels claros: "😐 Suave", "😫 Médio", "💀 Existencial"
- Animação sutil ao trocar

---

### Feature 5: Botão de Compartilhamento

**Descrição:**
Botões para compartilhar o site em redes sociais e grupos de trabalho.

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero compartilhar facilmente com amigos para espalhar o site.

**Functional Requirements:**

| ID   | Requirement                      | Priority | Notes                                |
| ---- | -------------------------------- | -------- | ------------------------------------ |
| F5.1 | Botão "Copiar Link"              | P0       | Copia URL para clipboard             |
| F5.2 | Botão "Compartilhar no Twitter"  | P0       | Abre popup com texto pré-preenchido  |
| F5.3 | Botão "Compartilhar no WhatsApp" | P0       | Link direto (mobile) ou Web WhatsApp |
| F5.4 | Feedback visual ao copiar        | P0       | Toast "Link copiado!"                |
| F5.5 | Tracking de compartilhamentos    | P1       | GA4 event                            |

**Critérios de Aceitação:**

- [x] Copiar link funciona em todos os navegadores
- [x] Compartilhamento abre em nova aba
- [x] Texto de compartilhamento é atrativo
- [x] OG image aparece no preview

**UI/UX Requirements:**

- Botões agrupados próximos ao CTA principal
- Ícones reconhecíveis (logos de redes)
- Hover states claros
- Mobile: Usar Web Share API quando disponível

**Textos de Compartilhamento:**

- Twitter: "É sexta? Descubra em: sextafeirachegou.com.br 🎉"
- WhatsApp: "Checando se já é sexta... 👀 sextafeirachegou.com.br"
- LinkedIn: "Trabalhador brasileiro, essa é para você: sextafeirachegou.com.br"

---

### Feature 6: Meta Tags para Compartilhamento (OG Image)

**Descrição:**
Meta tags Open Graph e Twitter Cards para preview bonito ao compartilhar.

**Prioridade:** 🔴 P0 (Must)

**User Story:**
Como usuário, quero que o link compartilhado tenha preview atrativo para aumentar cliques.

**Functional Requirements:**

| ID   | Requirement              | Priority | Notes                           |
| ---- | ------------------------ | -------- | ------------------------------- |
| F6.1 | OG image 1200x630px      | P0       | Design simples mas impactante   |
| F6.2 | OG title dinâmico        | P1       | Muda conforme dia da semana     |
| F6.3 | OG description atrativa  | P0       | "Descubra se é sexta com drama" |
| F6.4 | Twitter Card configurado | P0       | Large image summary             |
| F6.5 | Favicon configurado      | P0       | 🎉 ou logo simples              |

**Critérios de Aceitação:**

- [x] Preview aparece corretamente no Twitter
- [x] Preview aparece corretamente no WhatsApp
- [x] Preview aparece corretamente no LinkedIn
- [x] Preview aparece corretamente no Discord/Slack

**Assets Necessários:**

- OG image (1200x630px) - Design com texto "É Sexta?" dramático
- Favicon (multiple sizes)
- Apple touch icon

---

## 🛠 Technical Stack

### Frontend

| Layer               | Technology                      | Why                                                             |
| ------------------- | ------------------------------- | --------------------------------------------------------------- |
| Framework           | Astro v5.17                     | SSG, zero-JS default, islands architecture, SEO-friendly        |
| Language            | TypeScript                      | Type safety, refatoração segura                                 |
| Styling             | Tailwind CSS v4                 | Utility-first, CSS-first config via @theme, sem CSS customizado |
| Interactive Islands | React (via @astrojs/react)      | Islands para countdown, seletor, confetes                       |
| Animations          | Framer Motion + canvas-confetti | Confetes, transições suaves                                     |
| State               | React Hooks                     | Estado local apenas nas islands, sem Zustand/Redux              |

### Backend & Database

| Layer    | Technology       | Why                                        |
| -------- | ---------------- | ------------------------------------------ |
| Hosting  | Firebase Hosting | Deploy via CLI, CDN global, SSL automático |
| Database | NENHUM           | Tudo client-side, zero backend             |
| Storage  | localStorage     | Salvar nível de desespero                  |

### External Services

| Service          | Purpose              | Why                     |
| ---------------- | -------------------- | ----------------------- |
| Google Analytics | Tracking de visitas  | Métricas de sucesso     |
| Canvas Confetti  | Animação de confetes | Lib leve e performática |

### DevOps & Monitoring

| Tool             | Purpose                         |
| ---------------- | ------------------------------- |
| GitHub           | Version control                 |
| Firebase Hosting | Deployment (CLI)                |
| Google Analytics | Usage metrics + Core Web Vitals |

### Architecture

```
[Cliente/Browser]
       ↓
[Astro v5.17] (Static Generation + Islands)
       ↓
[Client-Side Logic]
   - Detecção de dia
   - localStorage (nível de desespero)
   - Animações
       ↓
[Firebase Hosting (CDN Global)]
```

**Key Decisions:**

1. **100% Client-Side:** Zero backend, tudo no navegador
2. **Static Site Generation:** Build time, performance máxima
3. **localStorage:** Persistência local, sem cookies ou DB
4. **Firebase Hosting:** CDN global, SSL automático, deploy via CLI
5. **TypeScript Strict Mode:** Catch errors cedo

---

## 🔄 User Flows

### Flow 1: Primeiro Acesso (New User)

**Objetivo:** Entender imediatamente o conceito e se divertir.

**Happy Path:**

1. **Landing**
   - Usuário acessa sextafeirachegou.com.br
   - Site detecta dia da semana instantaneamente

2. **Tela carregada (< 2s)**
   - Se sexta: Vê confetes + "É SEXTA!"
   - Se não sexta: Vê countdown + frase de desespero (nível médio)

3. **Exploração**
   - Lê a frase, ri (ou sofre junto)
   - Nota o seletor de nível de desespero

4. **Personalização**
   - Testa mudar nível (suave → médio → existencial)
   - Vê frases mudarem

5. **Compartilhamento**
   - Clica em "Compartilhar no Twitter"
   - Compartilha com amigos

**Alternative Paths:**

- **Mobile:** Usa Web Share API nativa
- **Retorno:** Nível de desespero já está salvo

---

### Flow 2: Usuário Recorrente (Sexta-feira)

**Objetivo:** Celebração rápida e compartilhamento.

**Happy Path:**

1. **Acesso direto**
   - Usuário volta na sexta de manhã
   - Vê "É SEXTA!" com confetes

2. **Celebração**
   - Lê frase de sobrevivência
   - Sorri/comemora mentalmente

3. **Compartilhamento**
   - Copia link e manda no grupo do trabalho
   - Ou compartilha no Twitter

**Tempo total:** < 30 segundos

---

### Flow 3: Checagem Diária (Segunda a Quinta)

**Objetivo:** Ver countdown e rir do desespero compartilhado.

**Happy Path:**

1. **Checagem rápida**
   - Acessa site na segunda de manhã
   - Vê "NÃO É SEXTA" + "Faltam 4 dias"

2. **Sofrimento compartilhado**
   - Lê frase existencial
   - Ri da própria situação

3. **Retorno semanal**
   - Checa novamente na terça, quarta, quinta
   - Vê countdown diminuir

**Critério de sucesso:** Taxa de retorno semanal > 20%

---

## 🏗 Non-Functional Requirements

### Performance

| Requirement              | Target  | How to Measure          |
| ------------------------ | ------- | ----------------------- |
| First Contentful Paint   | < 1s    | Lighthouse              |
| Largest Contentful Paint | < 1.5s  | Lighthouse              |
| Time to Interactive      | < 2s    | Lighthouse              |
| Total Bundle Size        | < 200KB | Webpack Bundle Analyzer |
| Lighthouse Score         | > 95    | Lighthouse CI           |

### Security

- [x] HTTPS obrigatório em produção
- [x] Sem coleta de dados pessoais (zero PII)
- [x] Sem cookies de tracking (opcional analytics anonimizado)
- [x] CSP (Content Security Policy) configurado
- [x] Sem vulnerabilidades de XSS (input sanitization)

### Accessibility

- [x] WCAG 2.1 Level AA compliance
- [x] Keyboard navigation (Tab, Enter)
- [x] Screen reader friendly (ARIA labels)
- [x] Contraste de cores adequado (4.5:1 mínimo)
- [x] Texto alternativo em emojis/ícones
- [x] Sem animações que causem motion sickness (prefers-reduced-motion)

### Scalability

- [x] Suportar tráfego viral (10k+ simultâneos)
- [x] Firebase Hosting CDN global (auto-scaling)
- [x] Assets estáticos servidos via CDN
- [x] Lazy loading de animações

### Browser Support

- [x] Chrome/Edge (últimas 2 versões)
- [x] Safari (últimas 2 versões)
- [x] Firefox (últimas 2 versões)
- [x] Mobile: iOS Safari 14+, Chrome Android
- [x] Fallback gracioso para browsers antigos

---

## 🔌 Integrations

### 1. Google Analytics

**Purpose:** Tracking de visitas e comportamento

**Authentication:** Tracking ID

**Events Tracked:**

- `page_view` - Visita à página
- `share_twitter` - Compartilhamento no Twitter
- `share_whatsapp` - Compartilhamento no WhatsApp
- `share_copy_link` - Link copiado
- `change_desperation_level` - Mudança de nível

**Rate Limits:** N/A (ilimitado)

**Error Handling:**

- Analytics falha → Site continua funcionando normalmente
- Bloqueador de ads → Degrada graciosamente

**Privacy:**

- Anonimizado (sem IP tracking)
- Sem cookies persistentes (opcional)
- LGPD compliant

---

### 2. Canvas Confetti (Biblioteca)

**Purpose:** Animação de confetes na tela "É SEXTA"

**Installation:** `npm install canvas-confetti`

**Usage:**

```tsx
import confetti from 'canvas-confetti';

confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 },
});
```

**Performance:**

- Lightweight (< 10KB gzipped)
- 60fps em mobile moderno
- Fallback: CSS animation se JS desabilitado

---

## ⚠️ Edge Cases & Error Handling

### Edge Case 1: Timezone Incorreto (Usuário fora do Brasil)

**Problema:** Usuário acessa de fora do Brasil, timezone local pode não ser sexta quando é sexta no BR.

**Solução:**

1. Sempre usar timezone de Brasília (GMT-3) via `Intl.DateTimeFormat`
2. Exibir horário de Brasília discretamente no rodapé
3. Mensagem: "Horário de Brasília (GMT-3)"

**UI Behavior:**

- Usuário vê resposta correta para Brasil
- Tooltip opcional: "Baseado no horário de Brasília"

---

### Edge Case 2: Meia-noite de Sexta (Transição)

**Problema:** Usuário acessa site exatamente à 00:00 de sexta ou à 00:00 de sábado.

**Solução:**

1. Verificar `getDay() === 5` (sexta é 5)
2. Se sexta, mostrar celebração independente da hora
3. Se sábado, mostrar easter egg opcional

**UI Behavior:**

- Sexta 00:00 → "É SEXTA!" (celebra o dia inteiro)
- Sábado 00:01 → "Você sobreviveu! Descanse." (easter egg)

---

### Edge Case 3: JavaScript Desabilitado

**Problema:** Site depende de JS para detecção de dia.

**Solução:**

1. Astro renderiza HTML estático por default, exibir mensagem "Habilite JavaScript para interatividade"
2. Conteúdo base (headline) visível sem JS; islands interativas (countdown, seletor) degradam graciosamente

**UI Behavior:**

- `<noscript>` tag com mensagem clara
- Fallback design mantém identidade visual

---

### Edge Case 4: localStorage Cheio ou Bloqueado

**Problema:** Navegador bloqueia localStorage (modo privado, settings).

**Solução:**

1. Wrap em try/catch ao salvar/carregar
2. Se falhar, usar default (nível "Médio")
3. Não mostrar erro ao usuário (silencioso)

**Code:**

```tsx
try {
  localStorage.setItem('desperationLevel', level);
} catch (e) {
  // Silently fail, use session state
}
```

---

### Edge Case 5: Animações com Motion Sickness

**Problema:** Usuários sensíveis a animações podem ter desconforto.

**Solução:**

1. Detectar `prefers-reduced-motion` media query
2. Se true, desabilitar confetes e animações
3. Manter celebração visual estática

**Code:**

```tsx
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

if (!prefersReducedMotion) {
  confetti();
}
```

---

## 📊 Success Metrics

### North Star Metric

**Métrica:** Visitas únicas por semana
**Definição:** Número de visitantes únicos (IPs distintos) por semana
**Target (3m):** 10.000 visitas/semana
**Como medir:** Google Analytics `Users` metric, filtrado por semana

### Feature-Specific Metrics

| Feature             | Métrica                  | Target (3m) | Ferramenta          |
| ------------------- | ------------------------ | ----------- | ------------------- |
| Detecção de dia     | Tempo de carregamento    | < 2s        | GA4 / Lighthouse    |
| Frases de desespero | Taxa de mudança de nível | > 20%       | GA4 custom event    |
| Compartilhamento    | Taxa de share            | > 15%       | GA4 event tracking  |
| Retorno semanal     | Cohort retention D7      | > 30%       | GA4 cohort analysis |

### Business Metrics

| Métrica               | Baseline | Target (3m) | Como Medir          |
| --------------------- | -------- | ----------- | ------------------- |
| Visitas totais        | 0        | 50.000      | GA4                 |
| Tempo médio na página | 0s       | > 20s       | GA4                 |
| Bounce rate           | 100%     | < 60%       | GA4                 |
| Referrers (social)    | 0        | > 40%       | GA4 acquisition     |
| Mobile vs Desktop     | N/A      | 60/40       | GA4 device category |

---

## 📝 Open Questions

- [x] OG image será estática ou dinâmica (muda conforme dia)? **R: Estática no MVP**
- [x] Usar Google Analytics? **R: GA4 (decisão do dev)**
- [x] Easter eggs para fim de semana? **R: P1, não no MVP inicial**
- [ ] Adicionar som opcional de celebração? **R: Avaliar pós-MVP**

---

## 📚 References

### Competitor Analysis

| Competitor        | Pricing | Pros            | Cons                      | Our Advantage                |
| ----------------- | ------- | --------------- | ------------------------- | ---------------------------- |
| isitfriday.com    | Free    | Simples, direto | Inglês, sem personalidade | Português BR, personalização |
| isitchristmas.com | Free    | Viral, simples  | Só funciona no Natal      | Funciona toda semana         |
| whatdayisit.com   | Free    | Funcional       | Chato, sem humor          | Dramático e engraçado        |

### Design References

- **isitfriday.com** - Simplicidade
- **isitchristmas.com** - Viralização
- **Linear** - Design limpo
- **Raycast** - Dark mode

---

**Última Atualização:** 23/02/2026
**Aprovado por:** Product Discovery Assistant
**Próxima Revisão:** Pós-MVP (após lançamento)
