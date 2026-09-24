import { describe, expect, it } from 'vitest';
import { KARO_10, PIKK_2, RANKS, SUITS, cardById, cardName, cardShortLabel, fullDeck, makeCard, sumValues, } from './cards';
describe('Kártyamodell (tasks 2.1)', () => {
    it('a teljes pakli 4x13 = 52 egyedi lapból áll', () => {
        const pakli = fullDeck();
        expect(pakli).toHaveLength(52);
        expect(new Set(pakli.map((c) => c.id)).size).toBe(52);
        for (const suit of SUITS) {
            expect(pakli.filter((c) => c.suit === suit)).toHaveLength(13);
        }
        for (const rank of RANKS) {
            expect(pakli.filter((c) => c.rank === rank)).toHaveLength(4);
        }
    });
    it('A = 1, B = 11, D = 12, K = 13 az ütésvizsgálatban', () => {
        expect(makeCard('pikk', 1).value).toBe(1);
        expect(makeCard('kor', 11).value).toBe(11);
        expect(makeCard('karo', 12).value).toBe(12);
        expect(makeCard('treff', 13).value).toBe(13);
        expect(makeCard('treff', 7).value).toBe(7);
    });
    it('magyar megnevezést ad minden lapnak', () => {
        expect(cardName(cardById('P1'))).toBe('pikk ász');
        expect(cardName(cardById('K11'))).toBe('kőr bubi');
        expect(cardName(cardById('R12'))).toBe('káró dáma');
        expect(cardName(cardById('T13'))).toBe('treff király');
        expect(cardShortLabel(cardById('P1'))).toBe('A♠');
        for (const lap of fullDeck()) {
            expect(cardName(lap)).toMatch(/^(pikk|kőr|káró|treff) \S+$/);
        }
    });
    it('a különleges pontlapok azonosítója stabil', () => {
        expect(KARO_10).toBe('R10');
        expect(PIKK_2).toBe('P2');
        expect(cardById(KARO_10).suit).toBe('karo');
        expect(cardById(PIKK_2).rank).toBe(2);
    });
    it('összeadja a lapértékeket', () => {
        expect(sumValues([cardById('P3'), cardById('K5')])).toBe(8);
        expect(sumValues([])).toBe(0);
    });
    it('ismeretlen azonosítóra hibát dob', () => {
        expect(() => cardById('X9')).toThrow();
    });
});
