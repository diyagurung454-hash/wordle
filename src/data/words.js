export const WORDS = [
  "BREAD", "CANDY", "DANCE", "EAGLE", "FROST", "GRAPE", "HEART", "JELLY",
  "KNIFE", "LEMON", "MOUSE", "NURSE", "PIANO", "QUEEN", "ROBOT", "SUGAR",
  "TIGER", "UNCLE", "VOICE", "WHALE",
];

export function getRandomWord() {
  const index = Math.floor(Math.random() * WORDS.length);
  return WORDS[index];
}