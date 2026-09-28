/**
 * Kártyamodell — tiszta tartományi kód, böngésző- és React-API nélkül.
 *
 * Fedett specifikáció:
 * - BR "Kártyaértékek az ütésvizsgálatban": ász = 1, számozott lapok névértékük,
 *   bubi = 11, dáma = 12, király = 13.
 * - E "Kártya": stabil, egyedi azonosító; egy kártya egyszerre pontosan egy helyen van.
 */

export type Suit = 'pikk' | 'kor' | 'karo' | 'treff';
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

/** Stabil, a grafikai assettel is egyező azonosító, pl. `P1` = pikk ász, `R10` = káró 10. */
export type CardId = string;

export interface Card {
  readonly id: CardId;
  readonly suit: Suit;
  readonly rank: Rank;
  /** Számérték az ütésvizsgálatban. Megegyezik a rank-kel, de külön nevesítve. */
  readonly value: number;
}

export const SUITS: readonly Suit[] = ['pikk', 'kor', 'karo', 'treff'] as const;
export const RANKS: readonly Rank[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] as const;

const SUIT_CODE: Record<Suit, string> = { pikk: 'P', kor: 'K', karo: 'R', treff: 'T' };

const SUIT_NAME: Record<Suit, string> = {
  pikk: 'spades',
  kor: 'hearts',
  karo: 'diamonds',
  treff: 'clubs',
};

const RANK_NAME: Record<Rank, string> = {
  1: 'ace',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
  7: 'seven',
  8: 'eight',
  9: 'nine',
  10: 'ten',
  11: 'jack',
  12: 'queen',
  13: 'king',
};

const RANK_SHORT: Record<Rank, string> = {
  1: 'A',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
};

export function cardId(suit: Suit, rank: Rank): CardId {
  return `${SUIT_CODE[suit]}${rank}`;
}

export function makeCard(suit: Suit, rank: Rank): Card {
  return { id: cardId(suit, rank), suit, rank, value: rank };
}

/** Magyar képernyőolvasó-név, pl. „pikk ász”. */
export function cardName(card: Card): string {
  return `${RANK_NAME[card.rank]} of ${SUIT_NAME[card.suit]}`;
}

/** Rövid, vizuális felirat, pl. „A♠”. */
export function cardShortLabel(card: Card): string {
  const glyph: Record<Suit, string> = { pikk: '♠', kor: '♥', karo: '♦', treff: '♣' };
  return `${RANK_SHORT[card.rank]}${glyph[card.suit]}`;
}

export function suitName(suit: Suit): string {
  return SUIT_NAME[suit];
}

/** Az összes lap a teljes, 52 lapos francia pakliban, rögzített alapsorrendben. */
export function fullDeck(): Card[] {
  const cards: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      cards.push(makeCard(suit, rank));
    }
  }
  return cards;
}

const BY_ID: ReadonlyMap<CardId, Card> = new Map(fullDeck().map((c) => [c.id, c]));

export function cardById(id: CardId): Card {
  const card = BY_ID.get(id);
  if (!card) throw new Error(`Unknown card id: ${id}`);
  return card;
}

export function tryCardById(id: CardId): Card | undefined {
  return BY_ID.get(id);
}

export function sumValues(cards: readonly Card[]): number {
  return cards.reduce((acc, c) => acc + c.value, 0);
}

/** Pontot érő különleges lapok. */
export const KARO_10: CardId = cardId('karo', 10);
export const PIKK_2: CardId = cardId('pikk', 2);
export function isAce(card: Card): boolean {
  return card.rank === 1;
}
export function isSpade(card: Card): boolean {
  return card.suit === 'pikk';
}
