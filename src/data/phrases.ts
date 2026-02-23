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

export const DESPERATION_PHRASES: Record<DesperationLevel, string[]> = {
  suave: [
    'Calma, faltam apenas X dias para sexta.',
    'Não é sexta ainda, mas você consegue.',
    'A semana está caminhando, tenha paciência.',
    'Falta um pouco, mas logo chega.',
    'Não desanime, sexta está chegando.',
    'Respire fundo, logo é sexta.',
    'Um dia de cada vez, você consegue.',
    'A sexta está no horizonte.',
    'Ainda não, mas em breve.',
    'Só mais alguns dias.',
  ],
  medio: [
    'Ainda não é sexta. Respira.',
    'Infelizmente, ainda faltam X dias.',
    'Sério? Você achou que já era sexta?',
    'NÃO. Ainda faltam X dias de sofrimento.',
    'A semana está demorando demais, né?',
    'Nem na metade ainda. Força.',
    'Você aguenta mais X dias... eu acho.',
    'Segunda de novo? Ah não, pera... ainda não é sexta.',
    'Sexta-feira está longe, meu amigo.',
    'Aguenta firme, falta bastante coisa.',
  ],
  existencial: [
    'NÃO. E você sabe disso.',
    'Nem tenta. Faltam X dias de agonia.',
    'Sexta? HAHAHAHA. Faltam X dias.',
    'O tempo é uma ilusão. Mas sim, ainda faltam X dias.',
    'Você realmente achou que seria fácil?',
    'A vida é dor. Faltam X dias.',
    'Abandone toda esperança. Ainda não é sexta.',
    'Por que você está checando? Obviamente não é.',
    'O vazio existencial continua por X dias.',
    'Você já sabe a resposta. Por que insiste?',
  ],
};

export const FRIDAY_PHRASES: string[] = [
  'FINALMENTE! Você sobreviveu à semana!',
  'É SEXTA! O fim de semana está aqui!',
  'Parabéns por ter chegado vivo até aqui!',
  'É SEXTA, MEU CONSAGRADO!',
  'Agora você pode desligar o despertador sem culpa!',
  'Você venceu a semana. Descanse, guerreiro.',
  'O melhor dia da semana finalmente chegou!',
  'Largue tudo! É sexta-feira!',
  'A semana acabou. Você merece isso.',
  'Sexta-feira: o dia em que a esperança se renova.',
];

export function getRandomPhrase(
  level: DesperationLevel,
  daysRemaining: number,
): string {
  const phrases = DESPERATION_PHRASES[level];
  const randomIndex = Math.floor(Math.random() * phrases.length);
  const phrase = phrases[randomIndex];
  return phrase.replace(/X/g, String(daysRemaining));
}

export function getRandomFridayPhrase(): string {
  const randomIndex = Math.floor(Math.random() * FRIDAY_PHRASES.length);
  return FRIDAY_PHRASES[randomIndex];
}
