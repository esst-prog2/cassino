import { describe, expect, it } from 'vitest';
import { containsMove } from './moves';
import { kovetkezoLeosztas, lapInvariansHelyes, lepj, szabalyosLepesek, ujJatszma, vegrehajt, } from './engine';
import { GYOZELMI_KUSZOB } from './profiles';
import { seededRandom } from './random';
import { bemondhato, halmozottBiztosPont, pontbontasAllapotbol } from './scoring';
/** Egy teljes, seedelt játszma véletlen — de mindig szabályos — lépésekkel. */
function jatszdVegig(seed, profil = '3+1') {
    const random = seededRandom(seed);
    let s = ujJatszma({ random, profil });
    let lepesek = 0;
    const bemondHaLehet = () => {
        for (const p of ['ember', 'gep']) {
            if (bemondhato(s, p)) {
                const e = vegrehajt(s, p, { type: 'bemondas' });
                expect(e.ok).toBe(true);
                if (e.ok)
                    s = e.state;
                return true;
            }
        }
        return false;
    };
    while (s.gyoztes === null && lepesek < 5000) {
        if (bemondHaLehet())
            break;
        if (s.fazis === 'pontozva') {
            s = kovetkezoLeosztas(s, random);
            expect(lapInvariansHelyes(s)).toBe(true);
            continue;
        }
        const soron = s.soronLevo;
        const lepesekLista = szabalyosLepesek(s, soron);
        expect(lepesekLista.length).toBeGreaterThan(0);
        const valasztott = lepesekLista[Math.floor(random.next() * lepesekLista.length)];
        expect(containsMove(lepesekLista, valasztott)).toBe(true);
        const elotte = s;
        const eredmeny = lepj(s, soron, valasztott);
        expect(eredmeny.ok).toBe(true);
        if (!eredmeny.ok)
            throw new Error(`Szabályos lépés elutasítva: ${eredmeny.reason}`);
        s = eredmeny.state;
        lepesek++;
        expect(lapInvariansHelyes(s)).toBe(true);
        expect(s.gyujtott.ember.length + s.gyujtott.gep.length).toBeGreaterThanOrEqual(elotte.gyujtott.ember.length + elotte.gyujtott.gep.length);
    }
    return { state: s, naplo: { leosztasok: s.leosztasSorszam, lepesek, gyoztes: s.gyoztes } };
}
describe('Teljes játszmák szimulációja és invariánsai (tasks 3.9)', () => {
    it('30 seedelt játszma szabályosan végigjátszható és győztessel zárul', () => {
        for (let seed = 0; seed < 30; seed++) {
            const { state, naplo } = jatszdVegig(seed);
            expect(naplo.gyoztes).not.toBeNull();
            expect(state.fazis).toBe('jatszma-vege');
            expect(lapInvariansHelyes(state)).toBe(true);
            expect(halmozottBiztosPont(state, state.gyoztes)).toBeGreaterThanOrEqual(GYOZELMI_KUSZOB);
            expect(naplo.leosztasok).toBeGreaterThanOrEqual(1);
        }
    });
    it('a 2+2 profil is végigjátszható, ugyanazzal a 11 pontos küszöbbel', () => {
        for (let seed = 100; seed < 110; seed++) {
            const { state } = jatszdVegig(seed, '2+2');
            expect(state.gyoztes).not.toBeNull();
            expect(halmozottBiztosPont(state, state.gyoztes)).toBeGreaterThanOrEqual(GYOZELMI_KUSZOB);
        }
    });
    it('ugyanaz a seed ugyanazt az állapotsorozatot adja', () => {
        const a = jatszdVegig(7);
        const b = jatszdVegig(7);
        expect(a.state.esemenyek).toEqual(b.state.esemenyek);
        expect(a.naplo).toEqual(b.naplo);
    });
    it('a pontbontás összege megegyezik a profil szerinti eredménnyel minden leosztás végén', () => {
        const random = seededRandom(4242);
        let s = ujJatszma({ random });
        let pontozasok = 0;
        for (let i = 0; i < 4000 && pontozasok < 3; i++) {
            if (s.fazis === 'pontozva') {
                const bontas = pontbontasAllapotbol(s, true);
                for (const oldal of [bontas.ember, bontas.gep]) {
                    expect(oldal.tetelek.reduce((a, t) => a + t.pont, 0)).toBe(oldal.osszesen);
                }
                expect(s.gyujtott.ember.length + s.gyujtott.gep.length).toBe(52);
                pontozasok++;
                s = kovetkezoLeosztas(s, random);
                continue;
            }
            const lepesek = szabalyosLepesek(s, s.soronLevo);
            const e = lepj(s, s.soronLevo, lepesek[Math.floor(random.next() * lepesek.length)]);
            if (!e.ok)
                throw new Error(e.reason);
            s = e.state;
        }
        expect(pontozasok).toBe(3);
    });
    it('a leosztásonkénti pontok összeadódnak, és a játszmapont nem csökken', () => {
        const random = seededRandom(31337);
        let s = ujJatszma({ random });
        let elozo = { ember: 0, gep: 0 };
        for (let i = 0; i < 4000; i++) {
            if (s.gyoztes !== null)
                break;
            if (s.fazis === 'pontozva') {
                expect(s.jatszmaPontok.ember).toBeGreaterThanOrEqual(elozo.ember);
                expect(s.jatszmaPontok.gep).toBeGreaterThanOrEqual(elozo.gep);
                elozo = { ...s.jatszmaPontok };
                if (bemondhato(s, 'ember') || bemondhato(s, 'gep'))
                    break;
                s = kovetkezoLeosztas(s, random);
                continue;
            }
            const lepesek = szabalyosLepesek(s, s.soronLevo);
            const e = lepj(s, s.soronLevo, lepesek[Math.floor(random.next() * lepesek.length)]);
            if (!e.ok)
                throw new Error(e.reason);
            s = e.state;
        }
        expect(elozo.ember + elozo.gep).toBeGreaterThan(0);
    });
});
