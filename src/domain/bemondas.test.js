import { describe, expect, it } from 'vitest';
import { keszitsAllapot } from '../test/allapot';
import { vegrehajt } from './engine';
import { bemondhato, halmozottBiztosPont } from './scoring';
/** Ember: négy ász + káró 10 + pikk 2 = 7 biztos pont, plusz a megadott táblák. */
function biztosPontosAllapot(tablaszam, profil = '3+1', jatszmaPont = 0) {
    return keszitsAllapot({
        profil,
        kezek: { ember: ['K5'], gep: ['T5'] },
        asztal: ['K7'],
        gyujtott: { ember: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'], gep: [] },
        tablak: { ember: tablaszam },
        jatszmaPontok: { ember: jatszmaPont, gep: 0 },
        soronLevo: 'ember',
    });
}
describe('„Kint vagyok” bemondás (tasks 3.8)', () => {
    it('11 biztos pontnál a bemondás lezárja a játszmát', () => {
        const s = biztosPontosAllapot(4);
        expect(halmozottBiztosPont(s, 'ember')).toBe(11);
        expect(bemondhato(s, 'ember')).toBe(true);
        const e = vegrehajt(s, 'ember', { type: 'bemondas' });
        expect(e.ok).toBe(true);
        if (!e.ok)
            return;
        expect(e.state.gyoztes).toBe('ember');
        expect(e.state.fazis).toBe('jatszma-vege');
        expect(e.esemenyek.map((x) => x.type)).toEqual(['bemondas', 'jatszma-vege']);
    });
    it('a korai bemondás nem zárja le a játszmát és nem változtat állapotot', () => {
        const s = biztosPontosAllapot(3); // 10 biztos pont
        expect(halmozottBiztosPont(s, 'ember')).toBe(10);
        const e = vegrehajt(s, 'ember', { type: 'bemondas' });
        expect(e.ok).toBe(false);
        if (e.ok)
            return;
        expect(e.reason).toBe('KORAI_BEMONDAS');
        expect(e.state).toBe(s);
        expect(e.reszletek?.halmozott).toBe(10);
    });
    it('a hamis bemondásnak nincs következménye: a játék pont- és körvesztés nélkül folytatódik', () => {
        const s = biztosPontosAllapot(3);
        const hamis = vegrehajt(s, 'ember', { type: 'bemondas' });
        expect(hamis.ok).toBe(false);
        const utana = hamis.ok ? hamis.state : hamis.state;
        expect(utana.soronLevo).toBe('ember');
        expect(utana.jatszmaPontok).toEqual(s.jatszmaPontok);
        expect(utana.gyujtott).toEqual(s.gyujtott);
        // A játék folytatható.
        const lepes = vegrehajt(utana, 'ember', { type: 'lerakas', kezlap: 'K5' });
        expect(lepes.ok).toBe(true);
    });
    it('az elmulasztott bemondás után a bemondás elérhető marad', () => {
        const s = biztosPontosAllapot(4);
        const lepes = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'K5' });
        expect(lepes.ok).toBe(true);
        if (!lepes.ok)
            return;
        expect(lepes.state.gyoztes).toBeNull();
        expect(bemondhato(lepes.state, 'ember')).toBe(true);
        const kesobb = vegrehajt(lepes.state, 'ember', { type: 'bemondas' });
        expect(kesobb.ok).toBe(true);
    });
    it('a többségi pont a leosztás közben nem biztos', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K5'], gep: ['T5'] },
            asztal: ['K7'],
            // 20 lap, köztük 6 pikk: sem a kártya-, sem a pikktöbbség nem dőlt el.
            gyujtott: {
                ember: ['P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'K2', 'K3', 'K4', 'K6'],
                gep: [],
            },
            jatszmaPontok: { ember: 8, gep: 0 },
            soronLevo: 'ember',
        });
        expect(halmozottBiztosPont(s, 'ember')).toBe(8);
        expect(bemondhato(s, 'ember')).toBe(false);
    });
    it('a 27. lap és a 7. pikk biztossá teszi a többségi pontot', () => {
        const huszonhet = Array.from({ length: 13 }, (_, i) => `P${i + 1}`).concat(Array.from({ length: 14 }, (_, i) => `K${i + 1}`).slice(0, 14));
        const s = keszitsAllapot({
            kezek: { ember: ['R5'], gep: ['T5'] },
            asztal: ['R7'],
            gyujtott: { ember: huszonhet.filter((id) => id !== 'K14'), gep: [] },
            soronLevo: 'ember',
        });
        // 13 pikk + 13 kőr = 26 lap → a kártyatöbbség még nem biztos, a pikktöbbség igen.
        expect(s.gyujtott.ember).toHaveLength(26);
        expect(halmozottBiztosPont(s, 'ember')).toBe(1 /* pikktöbbség */ + 2 /* pikk ász + kőr ász */ + 1 /* pikk 2 */);
    });
    it('a 2+2 profilban is 11 pont a küszöb', () => {
        const s = biztosPontosAllapot(4, '2+2');
        expect(halmozottBiztosPont(s, 'ember')).toBe(11);
        expect(bemondhato(s, 'ember')).toBe(true);
    });
    it('a leosztásokon átívelő játszmapont beleszámít a küszöbbe', () => {
        const s = biztosPontosAllapot(0, '3+1', 4); // 4 játszmapont + 7 biztos = 11
        expect(halmozottBiztosPont(s, 'ember')).toBe(11);
        expect(bemondhato(s, 'ember')).toBe(true);
    });
    it('lezárt játszmában további parancs nem fogadható el', () => {
        const s = biztosPontosAllapot(4);
        const e = vegrehajt(s, 'ember', { type: 'bemondas' });
        if (!e.ok)
            throw new Error('bemondás');
        const ujabb = vegrehajt(e.state, 'ember', { type: 'lerakas', kezlap: 'K5' });
        expect(ujabb.ok).toBe(false);
        if (!ujabb.ok)
            expect(ujabb.reason).toBe('A_JATSZMA_LEZARULT');
    });
});
