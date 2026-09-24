import { describe, expect, it } from 'vitest';
import { fullDeck } from './cards';
import { seededRandom, shuffle } from './random';
describe('Injektálható véletlenforrás (tasks 2.2)', () => {
    it('azonos seed azonos keverést ad', () => {
        const a = shuffle(fullDeck(), seededRandom(42)).map((c) => c.id);
        const b = shuffle(fullDeck(), seededRandom(42)).map((c) => c.id);
        expect(a).toEqual(b);
    });
    it('eltérő seed más sorrendet ad', () => {
        const a = shuffle(fullDeck(), seededRandom(1)).map((c) => c.id);
        const b = shuffle(fullDeck(), seededRandom(2)).map((c) => c.id);
        expect(a).not.toEqual(b);
    });
    it('a keverés megőrzi a paklit: nincs elveszett vagy duplikált lap', () => {
        const eredeti = fullDeck();
        for (let seed = 0; seed < 25; seed++) {
            const kevert = shuffle(eredeti, seededRandom(seed));
            expect(kevert).toHaveLength(52);
            expect(new Set(kevert.map((c) => c.id)).size).toBe(52);
            expect(eredeti.map((c) => c.id)).toEqual(fullDeck().map((c) => c.id));
        }
    });
    it('a seedelt forrás értékei a [0,1) tartományban vannak', () => {
        const r = seededRandom(7);
        for (let i = 0; i < 1000; i++) {
            const v = r.next();
            expect(v).toBeGreaterThanOrEqual(0);
            expect(v).toBeLessThan(1);
        }
    });
});
