# sextafeirachegou.com.br - Brief

> Resumo executivo de 1 página para alinhamento rápido

**Data:** 23/02/2026
**Autor:** Product Discovery Assistant
**Status:** ✅ Validated

---

## 🎯 Problema (em uma frase)

> Trabalhadores brasileiros precisam de uma válvula de escape divertida durante a semana de trabalho, e atualmente não existe uma forma simples e viral de expressar a ansiedade coletiva por sexta-feira.

---

## ✨ Solução (em uma frase)

> Site brasileiro que responde "é sexta?" com personalidade e drama: se não for, mostra countdown com frases de desespero; se for, celebra com confetes e mensagens de sobrevivência.

---

## 👥 Público-Alvo

### Persona Principal

**Quem é:**
Qualquer trabalhador brasileiro (CLT, PJ, remoto, presencial) de 22-45 anos que trabalha de segunda a sexta-feira.

**Dor principal:**
A semana de trabalho parece interminável. A sexta-feira é o único alívio visível, mas rastrear mentalmente "quantos dias faltam" aumenta a ansiedade.

**Resultado desejado:**
Rir da própria situação, compartilhar a dor coletiva com colegas, e ter um momento de leveza durante a semana.

---

## 🚀 Proposta de Valor

### Diferencial Competitivo

**O que você faz diferente/melhor:**

- ✅ 100% em português BR com humor brasileiro vs sites genéricos em inglês
- ✅ Personalização por nível de desespero (suave, médio, existencial) vs resposta única
- ✅ Foco em compartilhamento social (Twitter, Slack, Discord) vs uso individual
- ✅ Ultra-simples e rápido (< 1s load) vs sites cheios de ads

### Vs Alternativas Atuais

| Alternativa             | Problema                         | Nossa Solução                         |
| ----------------------- | -------------------------------- | ------------------------------------- |
| isitfriday.com (inglês) | Sem contexto cultural brasileiro | 100% português com referências locais |
| Calendário manual       | Chato e sem graça                | Dramático e compartilhável            |
| Memes do Twitter        | Efêmeros, não consistentes       | Site permanente e confiável           |

---

## 💰 Modelo de Negócio

### Monetização

**Modelo escolhido:**
[X] Free (sem monetização)

**Justificativa:**
MVP focado em validar viralização orgânica. Monetização (se houver) será considerada apenas após tração significativa (50k+ visitas/mês).

**Possibilidades futuras (pós-MVP):**

- Ads sutis (discretos, não invasivos)
- Easter eggs patrocinados por marcas
- Merchandise ("Sobrevivi à semana" t-shirts)

---

## 📊 Métricas de Sucesso

### North Star Metric

> A métrica principal que indica saúde do produto

**Métrica:** Visitas únicas por semana
**Target (3 meses):** 10.000 visitas/semana
**Como medir:** Google Analytics

### Métricas Secundárias

| Métrica                  | Baseline | Target (3m) | Como Medir                    |
| ------------------------ | -------- | ----------- | ----------------------------- |
| Taxa de compartilhamento | 0%       | 15%         | Event tracking (share button) |
| Tempo médio na página    | 0s       | 20s         | Analytics                     |
| Retorno semanal (sexta)  | 0%       | 30%         | Cohort analysis               |
| Bounce rate              | 100%     | <60%        | Analytics                     |

---

## 🎯 MVP Scope (resumo)

### ✅ O que ENTRA no MVP

**Must-Have (P0):**

- [x] Detecção automática do dia da semana (timezone BR)
- [x] Tela "É SEXTA!" com confetes e animação
- [x] Tela "NÃO É SEXTA" com countdown até sexta + frase de desespero
- [x] 3 níveis de desespero (suave, médio, existencial) - seletor persistente
- [x] Mínimo 10 frases por nível
- [x] Mobile-responsive
- [x] Meta tags para compartilhamento (OG image)

### ❌ O que NÃO ENTRA no MVP

**Won't Have (e por quê):**

- ❌ Detecção de feriados - Escopo adicional desnecessário, foco em sexta-feira apenas
- ❌ Sistema de usuários/login - Nenhum dado precisa ser salvo no servidor
- ❌ Monetização (ads, premium) - Validar tração orgânica primeiro
- ❌ Backend/database - Tudo client-side, zero infraestrutura
- ❌ Multi-idioma - Foco no público brasileiro

---

## ⏱️ Timeline

| Milestone                     | Prazo    | Status         |
| ----------------------------- | -------- | -------------- |
| MVP pronto                    | 3-5 dias | 🔄 In progress |
| Testes com amigos             | +1 dia   | ⏳ Pending     |
| Deploy produção               | +1 dia   | ⏳ Pending     |
| Compartilhar em redes sociais | +1 dia   | ⏳ Pending     |

**Tempo estimado total:** 5-7 dias (1 semana)

---

## 🚨 Riscos Principais

| Risco                       | Probabilidade | Impacto | Mitigação                                         |
| --------------------------- | ------------- | ------- | ------------------------------------------------- |
| Frases ficarem repetitivas  | Média         | Alto    | Banco com 30+ frases por nível, rotação aleatória |
| Não viralizar organicamente | Alta          | Médio   | OG image dinâmica + fácil compartilhamento        |
| Performance ruim em mobile  | Baixa         | Médio   | Mobile-first, Core Web Vitals antes do launch     |
| Concorrentes copiarem       | Baixa         | Baixo   | Lançar rápido, ser o primeiro/original            |

---

## ❓ Hipóteses a Validar

1. **Hipótese de Problema:**
   Trabalhadores brasileiros se identificam com humor sobre esperar sexta-feira
   ➜ Como validar: Taxa de compartilhamento > 10%, tempo na página > 15s

2. **Hipótese de Solução:**
   Um site minimalista com personalidade forte é mais memorável que "Sim/Não"
   ➜ Como validar: Taxa de retorno semanal > 20%, comentários positivos

3. **Hipótese de Viralização:**
   Compartilhamento em grupos de trabalho será o principal driver de tráfego
   ➜ Como validar: Referrer analysis (Discord, Slack, WhatsApp links)

---

## 🔗 Links Úteis

- **Repo:** TBD (não aplicável - apenas docs)
- **Produção:** https://sextafeirachegou.com.br (pós-deploy)
- **Analytics:** TBD (após configuração)

---

## 📝 Notas & Contexto Adicional

- Projeto 100% em Português do Brasil
- Nome original era "isitfriday.dev" mas mudou para ser mais brasileiro
- Monetização descartada do MVP - foco total em viralização orgânica
- Público não é limitado a devs - qualquer trabalhador
- Canais de descoberta: Twitter, Instagram, LinkedIn, Slack, Discord
- Prazo agressivo (dias) para aproveitar simplicidade do escopo

---

**Última atualização:** 23/02/2026
**Próxima revisão:** Após lançamento (análise de métricas)
