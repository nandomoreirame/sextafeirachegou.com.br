export type DesperationLevel = 'suave' | 'medio' | 'existencial';

export type PhraseEntry = {
  text: string;
  gif: string; // filename relative to /gifs/ (e.g. "suave-01.gif")
};

export const DESPERATION_LEVELS: DesperationLevel[] = [
  'suave',
  'medio',
  'existencial',
];

export const LEVEL_LABELS: Record<
  DesperationLevel,
  { emoji: string; label: string }
> = {
  suave: {
    emoji: '😐',
    label: 'Suave',
  },
  medio: {
    emoji: '😫',
    label: 'Médio',
  },
  existencial: {
    emoji: '💀',
    label: 'Existencial',
  },
};

// GIF themes (search keywords for giphy.com):
// suave-01: meditação, zen, calma
// suave-02: motivação, thumbs up, you can do it
// suave-03: caminhada, trilha, progresso
// suave-04: quase lá, quase chegando
// suave-05: sol nascendo, esperança
// suave-06: respiração, relaxamento, yoga
// suave-07: um passo de cada vez, escada
// suave-08: horizonte, pôr do sol, paisagem
// suave-09: expectativa, aguardando
// suave-10: contagem regressiva, countdown
// medio-01: suspiro, respira fundo, estresse
// medio-02: decepção, tristeza, sad
// medio-03: incredulidade, really?, seriously?
// medio-04: negação, no no no, denial
// medio-05: relógio lento, tempo demorando
// medio-06: tropeçando, falling, struggle
// medio-07: dúvida, unsure, maybe
// medio-08: confusão, confused, what day is it
// medio-09: distância, far away, longe
// medio-10: segurando firme, hold on, aguenta
// existencial-01: raiva, frustração, angry
// existencial-02: desespero, agonia, despair
// existencial-03: riso maníaco, evil laugh, villain
// existencial-04: matrix, glitch, tempo é ilusão
// existencial-05: vilão, it was never easy
// existencial-06: dor, pain, suffering, drama
// existencial-07: abandone a esperança, darkness, void
// existencial-08: facepalm, obviously, duh
// existencial-09: vazio, void, existencial crisis
// existencial-10: loop infinito, insanity, repetição
// friday-01: sobrevivência, survivor, champion
// friday-02: festa, party, dance, celebration
// friday-03: aplausos, clapping, bravo
// friday-04: celebração brasileira, samba, carnaval
// friday-05: despertador, alarm clock, freedom
// friday-06: guerreiro descansando, warrior, rest
// friday-07: fogos de artifício, fireworks
// friday-08: saindo do trabalho, leaving office, freedom
// friday-09: recompensa, reward, merece
// friday-10: renascimento, fênix, hope

export const DESPERATION_PHRASES: Record<DesperationLevel, PhraseEntry[]> = {
  suave: [
    { text: 'Calma, faltam apenas X dias para sexta.', gif: 'suave-01.gif' },
    { text: 'Não é sexta ainda, mas você consegue.', gif: 'suave-02.gif' },
    { text: 'A semana está caminhando, tenha paciência.', gif: 'suave-03.gif' },
    { text: 'Falta um pouco, mas logo chega.', gif: 'suave-04.gif' },
    { text: 'Não desanime, sexta está chegando.', gif: 'suave-05.gif' },
    { text: 'Respire fundo, logo é sexta.', gif: 'suave-06.gif' },
    { text: 'Um dia de cada vez, você consegue.', gif: 'suave-07.gif' },
    { text: 'A sexta está no horizonte.', gif: 'suave-08.gif' },
    { text: 'Ainda não, mas em breve.', gif: 'suave-09.gif' },
    { text: 'Só mais alguns dias.', gif: 'suave-10.gif' },
  ],
  medio: [
    { text: 'Ainda não é sexta. Respira.', gif: 'medio-01.gif' },
    { text: 'Infelizmente, ainda faltam X dias.', gif: 'medio-02.gif' },
    { text: 'Sério? Você achou que já era sexta?', gif: 'medio-03.gif' },
    { text: 'NÃO. Ainda faltam X dias de sofrimento.', gif: 'medio-04.gif' },
    { text: 'A semana está demorando demais, né?', gif: 'medio-05.gif' },
    { text: 'Nem na metade ainda. Força.', gif: 'medio-06.gif' },
    { text: 'Você aguenta mais X dias... eu acho.', gif: 'medio-07.gif' },
    {
      text: 'Segunda de novo? Ah não, pera... ainda não é sexta.',
      gif: 'medio-08.gif',
    },
    { text: 'Sexta-feira está longe, meu amigo.', gif: 'medio-09.gif' },
    { text: 'Aguenta firme, falta bastante coisa.', gif: 'medio-10.gif' },
  ],
  existencial: [
    { text: 'NÃO. E você sabe disso.', gif: 'existencial-01.gif' },
    { text: 'Nem tenta. Faltam X dias de agonia.', gif: 'existencial-02.gif' },
    { text: 'Sexta? HAHAHAHA. Faltam X dias.', gif: 'existencial-03.gif' },
    {
      text: 'O tempo é uma ilusão. Mas sim, ainda faltam X dias.',
      gif: 'existencial-04.gif',
    },
    {
      text: 'Você realmente achou que seria fácil?',
      gif: 'existencial-05.gif',
    },
    { text: 'A vida é dor. Faltam X dias.', gif: 'existencial-06.gif' },
    {
      text: 'Abandone toda esperança. Ainda não é sexta.',
      gif: 'existencial-07.gif',
    },
    {
      text: 'Por que você está checando? Obviamente não é.',
      gif: 'existencial-08.gif',
    },
    {
      text: 'O vazio existencial continua por X dias.',
      gif: 'existencial-09.gif',
    },
    {
      text: 'Você já sabe a resposta. Por que insiste?',
      gif: 'existencial-10.gif',
    },
  ],
};

export const FRIDAY_PHRASES: PhraseEntry[] = [
  { text: 'FINALMENTE! Você sobreviveu à semana!', gif: 'friday-01.gif' },
  { text: 'É SEXTA! O fim de semana está aqui!', gif: 'friday-02.gif' },
  { text: 'Parabéns por ter chegado vivo até aqui!', gif: 'friday-03.gif' },
  { text: 'É SEXTA, MEU CONSAGRADO!', gif: 'friday-04.gif' },
  {
    text: 'Agora você pode desligar o despertador sem culpa!',
    gif: 'friday-05.gif',
  },
  { text: 'Você venceu a semana. Descanse, guerreiro.', gif: 'friday-06.gif' },
  {
    text: 'O melhor dia da semana finalmente chegou!',
    gif: 'friday-07.gif',
  },
  { text: 'Largue tudo! É sexta-feira!', gif: 'friday-08.gif' },
  { text: 'A semana acabou. Você merece isso.', gif: 'friday-09.gif' },
  {
    text: 'Sexta-feira: o dia em que a esperança se renova.',
    gif: 'friday-10.gif',
  },
];

export function getRandomPhrase(
  level: DesperationLevel,
  daysRemaining: number,
): PhraseEntry {
  const phrases = DESPERATION_PHRASES[level];
  const randomIndex = Math.floor(Math.random() * phrases.length);
  const entry = phrases[randomIndex];
  return {
    text: entry.text.replace(/X/g, String(daysRemaining)),
    gif: entry.gif,
  };
}

export function getRandomFridayPhrase(): PhraseEntry {
  const randomIndex = Math.floor(Math.random() * FRIDAY_PHRASES.length);
  return FRIDAY_PHRASES[randomIndex];
}
