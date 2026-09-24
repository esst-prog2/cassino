/**
 * Kártyamodell — tiszta tartományi kód, böngésző- és React-API nélkül.
 *
 * Fedett specifikáció:
 * - BR "Kártyaértékek az ütésvizsgálatban": ász = 1, számozott lapok névértékük,
 *   bubi = 11, dáma = 12, király = 13.
 * - E "Kártya": stabil, egyedi azonosító; egy kártya egyszerre pontosan egy helyen van.
 */
export const SUITS = ['pikk', 'kor', 'karo', 'treff'];
export const RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
const SUIT_CODE = { pikk: 'P', kor: 'K', karo: 'R', treff: 'T' };
const SUIT_NAME = {
    pikk: 'pikk',
    kor: 'kőr',
    karo: 'káró',
    treff: 'treff',
};
const RANK_NAME = {
    1: 'ász',
    2: 'kettes',
    3: 'hármas',
    4: 'négyes',
    5: 'ötös',
    6: 'hatos',
    7: 'hetes',
    8: 'nyolcas',
    9: 'kilences',
    10: 'tízes',
    11: 'bubi',
    12: 'dáma',
    13: 'király',
};
const RANK_SHORT = {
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
    11: 'B',
    12: 'D',
    13: 'K',
};
export function cardId(suit, rank) {
    return `${SUIT_CODE[suit]}${rank}`;
}
export function makeCard(suit, rank) {
    return { id: cardId(suit, rank), suit, rank, value: rank };
}
/** Magyar képernyőolvasó-név, pl. „pikk ász”. */
export function cardName(card) {
    return `${SUIT_NAME[card.suit]} ${RANK_NAME[card.rank]}`;
}
/** Rövid, vizuális felirat, pl. „A♠”. */
export function cardShortLabel(card) {
    const glyph = { pikk: '♠', kor: '♥', karo: '♦', treff: '♣' };
    return `${RANK_SHORT[card.rank]}${glyph[card.suit]}`;
}
export function suitName(suit) {
    return SUIT_NAME[suit];
}
/** Az összes lap a teljes, 52 lapos francia pakliban, rögzített alapsorrendben. */
export function fullDeck() {
    const cards = [];
    for (const suit of SUITS) {
        for (const rank of RANKS) {
            cards.push(makeCard(suit, rank));
        }
    }
    return cards;
}
const BY_ID = new Map(fullDeck().map((c) => [c.id, c]));
export function cardById(id) {
    const card = BY_ID.get(id);
    if (!card)
        throw new Error(`Ismeretlen kártyaazonosító: ${id}`);
    return card;
}
export function tryCardById(id) {
    return BY_ID.get(id);
}
export function sumValues(cards) {
    return cards.reduce((acc, c) => acc + c.value, 0);
}
/** Pontot érő különleges lapok. */
export const KARO_10 = cardId('karo', 10);
export const PIKK_2 = cardId('pikk', 2);
export function isAce(card) {
    return card.rank === 1;
}
export function isSpade(card) {
    return card.suit === 'pikk';
}
