# sextafeirachegou.com.br - MVP Scope

> Definição clara do que entra e o que NÃO entra no MVP

**Data:** 23/02/2026
**Versão:** 1.0
**Status:** ✅ Approved

---

## 🎯 Visão do MVP

### Em uma frase, o que o MVP faz?

> "Site brasileiro que detecta automaticamente se é sexta-feira e responde com drama: celebração com confetes se for, countdown com frases de desespero personalizáveis se não for."

### Qual hipótese estamos testando?

> "Trabalhadores brasileiros vão acessar repetidamente e compartilhar organicamente um site que responde 'é sexta?' com humor e personalidade, gerando tráfego viral sem monetização."

### Como saberemos que funcionou?

> "10.000 visitas únicas por semana + taxa de compartilhamento > 15% + taxa de retorno semanal > 30% em 3 meses."

---

## ✅ Escopo: O que ENTRA

### Must Have (P0) - Sem isso não lança

> Features absolutamente essenciais. Se faltar, o MVP não funciona.

| Feature                       | Descrição                                                | Critério de Done                                            |
| ----------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| Detecção do dia da semana     | Sistema client-side que detecta se é sexta (timezone BR) | Funciona corretamente 7 dias por semana, timezone Brasília  |
| Tela "É SEXTA!"               | Celebração visual com confetes e animação                | Confetes aparecem, frase aleatória, visualmente impactante  |
| Tela "NÃO É SEXTA"            | Countdown até sexta + frase de desespero                 | Countdown atualiza em tempo real, frase aleatória por nível |
| Seletor de nível de desespero | 3 opções (Suave, Médio, Existencial)                     | Muda frases instantaneamente, salva no localStorage         |
| Banco de frases               | Mínimo 10 frases por nível (30 total)                    | Frases não se repetem seguidas, humor brasileiro            |
| Botão de compartilhamento     | Twitter, WhatsApp, Copiar Link                           | Funciona em desktop e mobile, feedback visual               |
| Meta tags OG                  | OG image + title + description para preview              | Preview bonito no Twitter, WhatsApp, Discord, Slack         |
| Mobile-responsive             | Layout funciona em mobile e desktop                      | Testado em 3+ dispositivos, touch-friendly                  |

**Total de features P0:** 8 features
**Estimativa de tempo:** 3-5 dias

---

### Should Have (P1) - Importante, mas pode esperar v1.1

> Features valiosas mas não bloqueiam o lançamento.

| Feature                          | Descrição                                       | Por que não é P0                             |
| -------------------------------- | ----------------------------------------------- | -------------------------------------------- |
| Easter eggs (fim de semana)      | Mensagem diferente sábado/domingo               | Nice to have, não afeta uso principal        |
| 30+ frases por nível             | Expandir banco de frases                        | 10 frases já são suficientes para MVP        |
| Histórico de sextas sobrevividas | Contador de quantas sextas o usuário voltou     | Gamificação é interessante mas não essencial |
| Animações mais elaboradas        | Confetes com física realista, transições suaves | Versão básica já cumpre o papel              |
| Modo escuro/claro                | Toggle de tema                                  | Pode ser definido um padrão (dark)           |
| Sons opcionais                   | Som de celebração (muted por padrão)            | Pode distrair, polêmico                      |

**Quando adicionar:** Após 1.000 visitas únicas e feedback positivo dos primeiros usuários.

---

### Could Have (P2) - Nice to have

> Features que agregariam valor mas não são prioridade.

| Feature                      | Descrição                                  | Quando considerar                         |
| ---------------------------- | ------------------------------------------ | ----------------------------------------- |
| Web Share API nativa         | Usar API nativa de compartilhamento mobile | Se > 70% do tráfego for mobile            |
| PWA offline                  | Funcionar offline após primeiro acesso     | Se houver demanda clara                   |
| Wallpapers downloadáveis     | Imagens de fundo temáticas                 | Se houver engajamento alto                |
| Integração Slack/Discord bot | Bot que avisa quando é sexta               | Feature complexa, avaliar após 10k users  |
| Multi-idioma                 | Inglês, espanhol                           | Só se houver tração internacional         |
| Analytics dashboard público  | Mostrar estatísticas de uso                | Transparência é legal mas não prioritário |

---

## ❌ Escopo: O que NÃO ENTRA

### Explicitamente Fora do MVP

> Features que definitivamente não entram agora.

| Feature                    | Por que não entra                                                            | Quando reconsiderar                                                    |
| -------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Detecção de feriados       | Complexidade alta (feriados regionais, móveis, estaduais) + escopo adicional | Após validar tração com "só sextas", se houver demanda clara (surveys) |
| Sistema de usuários/login  | Desnecessário - nenhum dado precisa estar no servidor                        | Nunca, a menos que haja feature que exija (social, rankings)           |
| Backend/Database           | Tudo funciona client-side, zero necessidade                                  | Nunca, a menos que scale exija (improvável)                            |
| Monetização (ads, premium) | Distrai do core, prejudica viralização                                       | Após 50k visitas/mês sustentáveis, se fizer sentido                    |
| Comentários/comunidade     | Escopo totalmente diferente, manutenção alta                                 | Possível v2.0 se virar plataforma social                               |
| Customização de frases     | Permite spam/abuso, moderação necessária                                     | Nunca (mantém curadoria)                                               |
| Rankings/leaderboards      | Gamificação complexa, requer backend                                         | Possível v2.0 se validar "contador de sextas"                          |
| App nativo iOS/Android     | PWA é suficiente, desenvolvimento 10x mais caro                              | Só se 80%+ mobile E demanda clara por app                              |

---

### Tentações Comuns a Evitar

> Checklist de features que geralmente complicam MVPs desnecessariamente.

**User Management:**

- [x] ~~Múltiplos tipos de usuário~~ → Nenhum tipo, sem login
- [x] ~~Dashboard de admin elaborado~~ → Sem admin
- [x] ~~Convites/onboarding complexo~~ → Zero onboarding
- [x] ~~Permissões granulares~~ → N/A

**Technical Complexity:**

- [x] ~~Multi-tenancy complexo~~ → N/A
- [x] ~~Internacionalização (i18n)~~ → Português BR apenas
- [x] ~~API pública~~ → Sem API
- [x] ~~GraphQL~~ → Sem backend
- [x] ~~Real-time tudo~~ → Client-side apenas

**Business Features:**

- [x] ~~Múltiplos planos~~ → Zero planos
- [x] ~~Billing complexo~~ → Sem billing
- [x] ~~Programa de afiliados~~ → N/A
- [x] ~~Analytics avançados~~ → GA4 básico suficiente
- [x] ~~A/B testing~~ → Decisões baseadas em feedback

**Content & Data:**

- [x] ~~Sistema de notificações~~ → N/A
- [x] ~~Chat/Mensagens~~ → N/A
- [x] ~~Gamification~~ → Mínimo (P1: contador de sextas)
- [x] ~~Social features~~ → Só compartilhamento

---

## 🎨 Decisões de Simplificação

### Autenticação

**Escolha:**

- [x] Sem autenticação (site público)

**Justificativa:** Nenhum dado pessoal precisa ser salvo. localStorage resolve persistência de preferências.

**Não fazer:**

- ❌ Login com qualquer provedor
- ❌ Cookies de sessão
- ❌ Autenticação de qualquer tipo

---

### Billing/Monetização

**Escolha:**

- [x] Free only (sem monetização no MVP)

**Justificativa:** Foco total em viralização orgânica. Ads ou premium prejudicam experiência e compartilhamento.

**Não fazer:**

- ❌ Ads de qualquer tipo
- ❌ Premium features
- ❌ Paywall
- ❌ Donations/tip jar (pode adicionar pós-MVP)

---

### UI/UX

**Escolha:**

- [x] Dark mode padrão (sem toggle no MVP)
- [x] Mobile-first (mas funciona bem em desktop)
- [x] Zero onboarding (auto-explicativo)
- [x] Animações sutis (confetes apenas)

**Não fazer:**

- ❌ Onboarding tutorial
- ❌ Tour guiado
- ❌ Customização de cores/temas
- ❌ Arrastar e soltar
- ❌ Configurações complexas

---

### Features Técnicas

**Escolha:**

- [x] 100% client-side (zero backend)
- [x] Static site (Astro SSG)
- [x] localStorage para persistência
- [x] Detecção de dia via JavaScript nativo

**Não fazer:**

- ❌ Backend/API
- ❌ Database (Firestore, Supabase, etc) - Firebase usado apenas para hosting
- ❌ Server-side logic (além de SSG)
- ❌ Autenticação
- ❌ Rate limiting (não precisa)
- ❌ Logs de servidor (GA4 é suficiente)

---

## 👥 Personas no MVP

### Persona Principal (foco total)

**Nome:** Carlos - O Trabalhador CLT Cansado

**Quem é:** Trabalhador brasileiro (22-45 anos), segunda a sexta, escritório ou remoto

**Job to be Done:** Ter um momento leve e divertido durante a semana, compartilhar a dor coletiva de esperar sexta

**Por que foco nele:**

- Representa 80%+ do público-alvo
- Acessa redes sociais ativamente (Twitter, Slack, Discord)
- Compartilha memes de trabalho regularmente
- Acesso fácil para testar (amigos do usuário)

---

### Personas FORA do MVP

> Personas válidas mas não são prioridade agora.

| Persona                      | Por que não agora                  | Quando considerar                 |
| ---------------------------- | ---------------------------------- | --------------------------------- |
| Estudantes (segunda a sexta) | Cultura diferente (não "trabalho") | v2.0 se houver demanda            |
| Aposentados                  | Não se identificam com "trabalho"  | Nunca (fora do escopo)            |
| Desempregados                | Sensível, pode ser ofensivo        | Nunca (fora do escopo)            |
| Trabalhadores internacionais | Sem contexto cultural BR           | v2.0 multi-idioma (se validar BR) |

---

## 🔄 Fluxos Críticos

> Os 2-3 fluxos principais que DEVEM funcionar perfeitamente.

### Fluxo 1: Primeiro Acesso (Sexta-feira)

```
1. Usuário acessa sextafeirachegou.com.br (compartilhado por amigo)
2. Site detecta que é sexta-feira (< 1s)
3. Confetes aparecem + "É SEXTA!" grande
4. Lê frase de celebração ("Você sobreviveu à semana!")
5. Clica "Compartilhar no Twitter"
6. Tweet pré-preenchido abre
7. Compartilha com amigos
```

**Critério de sucesso:** 70% dos que chegam compartilham ou salvam o link.

---

### Fluxo 2: Primeiro Acesso (Meio de semana)

```
1. Usuário acessa site (descobriu no Twitter)
2. Site detecta que é quarta-feira
3. Vê "NÃO É SEXTA" + countdown "Faltam 2 dias"
4. Lê frase de desespero (nível médio - padrão)
5. Ri da própria situação
6. Testa mudar nível (clica em "Existencial")
7. Frase muda para humor mais pesado
8. Ri mais ainda
9. Copia link e manda no Slack do trabalho
```

**Critério de sucesso:** 80% dos que acessam testam mudar o nível de desespero.

---

### Fluxo 3: Retorno Semanal (Sexta de manhã)

```
1. Usuário lembra do site na sexta de manhã
2. Acessa direto (digitou URL ou salvou)
3. Vê celebração "É SEXTA!"
4. Sorri/comemora
5. Compartilha no grupo do trabalho
6. Volta na próxima segunda (checagem compulsiva)
```

**Critério de sucesso:** 30% dos usuários voltam na semana seguinte (retention D7).

---

## 🛠 Stack do MVP

### Escolhas Definitivas

| Camada              | Tecnologia                      | Justificativa                                            |
| ------------------- | ------------------------------- | -------------------------------------------------------- |
| Framework           | Astro v5.17                     | SSG, zero-JS default, islands architecture, deploy fácil |
| Language            | TypeScript                      | Type safety, refatoração segura                          |
| Styling             | Tailwind CSS v4                 | CSS-first config, velocidade, sem CSS customizado        |
| Interactive Islands | React (via @astrojs/react)      | Islands para partes interativas (countdown, seletor)     |
| Animations          | Framer Motion + canvas-confetti | Suave, performático                                      |
| State               | React Hooks + localStorage      | Simples, sem Zustand/Redux                               |
| Hosting             | Firebase Hosting                | Deploy via CLI, CDN global                               |
| Analytics           | Google Analytics 4              | Métricas de sucesso                                      |

**Alternativas consideradas:**

| O que     | Alternativa    | Por que não escolhemos                                              |
| --------- | -------------- | ------------------------------------------------------------------- |
| Framework | Next.js v16    | Astro oferece zero-JS default e melhor performance estática         |
| Styling   | CSS Modules    | Tailwind é mais rápido                                              |
| Hosting   | Netlify/Vercel | Firebase Hosting tem CDN global e integração com ecossistema Google |
| Analytics | Mixpanel       | GA4 são mais simples                                                |

---

### O que NÃO usar (complexidade desnecessária)

**Backend/Infrastructure:**

- [x] ~~Backend de qualquer tipo~~ → 100% client-side
- [x] ~~Database~~ → localStorage é suficiente
- [x] ~~API routes~~ → Zero necessidade
- [x] ~~Server-side rendering (SSR)~~ → SSG é melhor
- [x] ~~Serverless functions~~ → Sem backend

**Frontend:**

- [x] ~~Redux/Zustand~~ → React hooks nas islands é suficiente
- [x] ~~React Query/SWR~~ → Sem fetch de API
- [x] ~~Styled Components~~ → Tailwind é mais rápido
- [x] ~~Storybook~~ → MVP simples demais
- [x] ~~Design system completo~~ → Componentes básicos

**Infra:**

- [x] ~~Docker~~ → Firebase Hosting serve arquivos estáticos direto
- [x] ~~CI/CD complexo~~ → Firebase CLI deploy é suficiente
- [x] ~~Monorepo~~ → Projeto único

---

## ⏱️ Timeline Estimado

### Breakdown por Fase

| Fase                 | Duração | Entregáveis                           |
| -------------------- | ------- | ------------------------------------- |
| **Setup**            | 2 horas | Astro + Tailwind v4 + deploy Firebase |
| **Core Logic**       | 4 horas | Detecção de dia + countdown + frases  |
| **UI "É SEXTA"**     | 3 horas | Design + confetes + animação          |
| **UI "NÃO É SEXTA"** | 3 horas | Design + countdown + seletor          |
| **Compartilhamento** | 2 horas | Botões + OG tags                      |
| **Banco de frases**  | 2 horas | 30 frases (10 por nível)              |
| **Polish & Testing** | 4 horas | Mobile test, performance, bugs        |
| **Deploy produção**  | 1 hora  | Domain, DNS, SSL                      |

**Total:** **20-24 horas de desenvolvimento (3-5 dias)**

### Milestones Principais

```
Dia 1: Setup + Core Logic (6h)
Dia 2: UI "É SEXTA" + "NÃO É SEXTA" (6h)
Dia 3: Compartilhamento + Frases (4h)
Dia 4: Polish + Deploy (5h)
Dia 5: Testes com amigos + ajustes (3h)
```

---

## ✅ Definition of Done (MVP)

O MVP está pronto quando **TODAS** as condições forem verdadeiras:

### Funcionalidade

- [x] Detecta corretamente 7 dias da semana (timezone Brasília)
- [x] Tela "É SEXTA" com confetes funcionando
- [x] Tela "NÃO É SEXTA" com countdown atualizado
- [x] 3 níveis de desespero (30 frases total)
- [x] Seletor de nível salva no localStorage
- [x] Botões de compartilhamento funcionais
- [x] Zero bugs críticos (P0)

### Qualidade

- [x] Performance: Lighthouse score > 90
- [x] Mobile responsivo (testado em 3+ dispositivos)
- [x] Cross-browser (Chrome, Safari, Firefox)
- [x] Accessibility básica (keyboard nav, contrast)
- [x] Confetes não travam mobile

### Deploy

- [x] Em produção (Firebase Hosting)
- [x] SSL/HTTPS configurado
- [x] Domain customizado (sextafeirachegou.com.br)
- [x] Analytics configurado (GA4)
- [x] OG image funcionando (teste em Twitter, WhatsApp)

### Validação

- [x] Pelo menos **5 amigos** testaram e deram feedback
- [x] Zero bugs reportados por testers
- [x] Compartilhamento funciona (testado em 3+ plataformas)

**Se tudo acima = TRUE → MVP DONE ✅**

---

## 🚨 Riscos e Mitigações

| Risco                             | Probabilidade | Impacto  | Mitigação                                                     |
| --------------------------------- | ------------- | -------- | ------------------------------------------------------------- |
| Scope creep (adicionar features)  | 🔴 Alta       | 🔴 Alto  | Revisar este doc antes de cada feature, dizer NÃO             |
| Frases ficarem chatas/repetitivas | 🟡 Média      | 🟡 Médio | 30+ frases, rotação aleatória, feedback de testers            |
| Performance ruim em mobile        | 🟢 Baixa      | 🟡 Médio | Testar em 3+ dispositivos antes do launch                     |
| Não viralizar organicamente       | 🔴 Alta       | 🔴 Alto  | Facilitar compartilhamento, OG image impactante, lançar sexta |
| Concorrentes copiarem rápido      | 🟡 Média      | 🟢 Baixo | Lançar rápido (5 dias), ser o primeiro/original               |

**Plano de Contingência:**

- Se scope creep → Mover para backlog P1/P2, focar no P0
- Se frases ruins → Iterar com feedback de amigos pré-launch
- Se performance ruim → Remover confetes complexos, usar CSS simples
- Se não viralizar → Pedir feedback, ajustar copy, tentar outros canais
- Se copiarem → Manter qualidade superior, lançar features P1 rápido

---

## 🧪 Hipóteses a Validar

> O que estamos testando com o MVP

| #   | Hipótese                                                 | Como Validar                       | Sucesso =                                   |
| --- | -------------------------------------------------------- | ---------------------------------- | ------------------------------------------- |
| 1   | Trabalhadores BR se identificam com humor sobre sexta    | Tempo na página + compartilhamento | Tempo > 15s, share rate > 10%               |
| 2   | Personalização (níveis de desespero) aumenta engajamento | Event tracking (mudança de nível)  | 50%+ mudam de nível                         |
| 3   | Compartilhamento social será driver principal de tráfego | Referrer analysis                  | 60%+ tráfego vem de social/compartilhamento |
| 4   | Retorno semanal (sexta) cria hábito                      | Cohort retention                   | 30%+ voltam D7                              |

**Quando pivotar:**

- Se < 1.000 visitas em 1 mês → Problema não é grande, repensar canais
- Se bounce rate > 80% → UX está ruim ou proposta não é clara
- Se share rate < 5% → Não é viral o suficiente, melhorar copy
- Se tempo < 10s → Não está engajando, frases ruins ou design confuso

---

## 🔜 Próximos Passos Pós-MVP

> O que vem depois de validar o MVP

### v1.1 (Quick Wins - Se validar tração)

1. [x] Easter eggs (sábado/domingo)
2. [x] Expandir banco de frases (50+ por nível)
3. [x] Modo claro/escuro (toggle)
4. [x] Histórico de "sextas sobrevividas"
5. [x] Sons opcionais (muted por padrão)

**Critério para desenvolver:** 5.000 visitas/mês sustentáveis

---

### v1.2 (Retention - Se houver demanda)

1. [x] PWA offline
2. [x] Web Share API nativa (mobile)
3. [x] Animações mais elaboradas
4. [x] Wallpapers downloadáveis

**Critério para desenvolver:** 20.000 visitas/mês + feedback pedindo features

---

### v2.0 (Expansion - Só se viralizar forte)

1. [x] Integração Slack/Discord bot
2. [x] Feriados brasileiros (opcional)
3. [x] Rankings/leaderboards (gamificação)
4. [x] Multi-idioma (inglês, espanhol)

**Critério para desenvolver:** 100.000 visitas/mês sustentáveis + time/budget disponível

---

### Monetização (Só se relevante)

**Quando considerar:** 50.000+ visitas/mês sustentáveis por 3+ meses

**Opções:**

- Ads discretos (Google AdSense)
- Easter eggs patrocinados (marcas parceiras)
- Merchandise ("Sobrevivi à semana" t-shirts)
- Donations (Buy me a coffee)

**Critério:** Não prejudicar viralização ou experiência

---

## 📏 Regra de Ouro

Quando em dúvida se algo entra no MVP, pergunte:

> **"Posso validar a hipótese de viralização SEM essa feature?"**

- ✅ Se SIM → **NÃO entra no MVP**
- ❌ Se NÃO → **Pode entrar** (mas confirme se é realmente essencial)

**Exemplos:**

| Feature             | Hipótese principal          | Necessária? | Decisão  |
| ------------------- | --------------------------- | ----------- | -------- |
| Detecção de dia     | Validar se é útil/engraçado | SIM         | ✅ P0    |
| Frases de desespero | Validar personalidade/humor | SIM         | ✅ P0    |
| 3 níveis            | Validar personalização      | SIM         | ✅ P0    |
| Compartilhamento    | Validar viralização         | SIM         | ✅ P0    |
| Easter eggs         | Validar engagement extra    | NÃO         | ❌ P1    |
| Modo escuro         | Validar preferência visual  | NÃO         | ❌ P1    |
| Feriados            | Validar escopo adicional    | NÃO         | ❌ P2    |
| Backend/DB          | Validar... nada             | NÃO         | ❌ Never |

---

**Última Atualização:** 23/02/2026
**Aprovado por:** Product Discovery Assistant
**Próxima Revisão:** Pós-launch (análise de métricas semanais)

---

## 🎯 Lembrete Final

**MVP = Minimum _Viable_ Product**

- **Minimum:** O mínimo para funcionar (não o ideal)
- **Viable:** Viável para validar viralização (não para competir com tudo)
- **Product:** Algo que gera valor real (diversão, alívio, conexão)

**Mantra:** "Lança em 5 dias, valida em 30, itera depois." 🚀
