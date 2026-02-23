# sextafeirachegou.com.br

Site brasileiro que responde "é sexta?" com personalidade e drama. Se não for sexta: countdown com frases de desespero personalizáveis (suave, médio, existencial). Se for: confetes e mensagens de sobrevivência. 100% em português do Brasil, focado em viralização orgânica através de compartilhamento social.

## Visão Geral

**Problema:** Trabalhadores brasileiros não têm uma válvula de escape leve e divertida para expressar a ansiedade coletiva por sexta-feira.

**Solução:** Site minimalista que detecta automaticamente se é sexta-feira e responde com drama:

- **É SEXTA:** Celebração com confetes e mensagens de sobrevivência
- **NÃO É SEXTA:** Countdown em tempo real + frases de desespero baseadas no nível escolhido

**Diferencial:** 100% português BR, personalização por nível de humor, ultra-rápido (< 2s), zero monetização no MVP (foco em viralização).

## Público-Alvo

Qualquer trabalhador brasileiro (22-45 anos) que trabalha de segunda a sexta-feira:

- CLT, PJ, remoto, presencial
- Ativo em redes sociais (Twitter, Slack, Discord, Instagram, LinkedIn)
- Compartilha memes de trabalho regularmente

## Escopo MVP

### Must Have (P0)

- ✅ Detecção automática do dia da semana (timezone Brasília)
- ✅ Tela "É SEXTA!" com confetes e animação
- ✅ Tela "NÃO É SEXTA" com countdown em tempo real
- ✅ Seletor de nível de desespero (Suave, Médio, Existencial)
- ✅ 30 frases (10 por nível)
- ✅ Botões de compartilhamento (Twitter, WhatsApp, Copy Link)
- ✅ Meta tags OG para preview social
- ✅ Mobile-responsive

### Won't Have

- ❌ Detecção de feriados
- ❌ Sistema de login/usuários
- ❌ Backend/Database
- ❌ Monetização (ads, premium)
- ❌ Multi-idioma (apenas pt-br)

## Stack Técnico

- **Frontend:** Astro v5.17, TypeScript, Tailwind CSS v4
- **Animações:** Framer Motion + canvas-confetti
- **Hosting:** Firebase Hosting
- **Analytics:** Google Analytics 4
- **Persistência:** localStorage (nível de desespero)

## Métricas de Sucesso

**North Star:** 10.000 visitas únicas/semana em 3 meses

**Secundárias:**

- Taxa de compartilhamento > 15%
- Tempo médio na página > 20s
- Retorno semanal (sexta) > 30%
- Bounce rate < 60%

## Timeline

**MVP:** 3-5 dias de desenvolvimento

- Dia 1: Setup + Core Logic (6h)
- Dia 2: UI "É SEXTA" + "NÃO É SEXTA" (6h)
- Dia 3: Compartilhamento + Banco de Frases (4h)
- Dia 4: Polish + Deploy (5h)
- Dia 5: Testes com amigos + ajustes (3h)

## Documentação Completa

1. **[BRIEF.md](./BRIEF.md)** - Resumo executivo de 1 página
2. **[PRD.md](./PRD.md)** - Especificação técnica completa
3. **[MVP-SCOPE.md](./MVP-SCOPE.md)** - Definição clara do escopo mínimo
4. **[LANDING-PAGE-SPEC.md](./LANDING-PAGE-SPEC.md)** - Estrutura da página (sem copy)
5. **[DESIGN-GUIDELINES.md](./DESIGN-GUIDELINES.md)** - Sistema de design base

## Hipóteses a Validar

1. **Problema:** Trabalhadores brasileiros se identificam com humor sobre esperar sexta-feira
   - **Validação:** Taxa de compartilhamento > 10%, tempo na página > 15s

2. **Solução:** Site minimalista com personalidade forte é mais memorável que "Sim/Não"
   - **Validação:** Taxa de retorno semanal > 20%

3. **Viralização:** Compartilhamento social será o principal driver de tráfego
   - **Validação:** 60%+ tráfego vem de referrers sociais

## Próximos Passos

### Pós-MVP (v1.1 - Se validar tração)

- Easter eggs (sábado/domingo)
- Expandir banco de frases (50+ por nível)
- Modo claro/escuro (toggle)
- Histórico de "sextas sobrevividas"

### v2.0 (Só se viralizar forte)

- Integração Slack/Discord bot
- Feriados brasileiros (opcional)
- Multi-idioma

---

**Status:** 📝 Documentação completa | 🚀 Aguardando implementação

**Autor:** Product Discovery Assistant
**Data:** 23/02/2026
