import { describe, expect, it } from 'vitest';
import { cardById, fullDeck } from './cards';
import { osszesit, pontoz } from './scoring';
function osztas(emberLapok) {
    const ember = emberLapok.map(cardById);
    const emberIds = new Set(emberLapok);
    const gep = fullDeck().filter((c) => !emberIds.has(c.id));
    return { ember, gep };
}
function pontozzuk(emberLapok, profil = '3+1', tablak = { ember: 0, gep: 0 }) {
    return pontoz({ gyujtott: osztas(emberLapok), tablak, profil, leosztasLezarult: true });
}
const PIKKEK = Array.from({ length: 13 }, (_, i) => `P${i + 1}`);
const KOROK = Array.from({ length: 13 }, (_, i) => `K${i + 1}`);
describe('Tételes pontszámítás (tasks 3.7)', () => {
    it('a klasszikus 3+1 profil alappontjainak összege 11', () => {
        // Ember: minden pikk + a további három ász + a káró 10 + tíz kőr = 27 lap.
        const ember = [...PIKKEK, 'K1', 'R1', 'T1', 'R10', ...KOROK.slice(1, 11)];
        const b = pontozzuk(ember);
        expect(b.ember.lapszam).toBe(27);
        const tetel = (k) => b.ember.tetelek.find((t) => t.kategoria === k);
        expect(tetel('kartyatobbseg').pont).toBe(3);
        expect(tetel('pikktobbseg').pont).toBe(1);
        expect(tetel('karo10').pont).toBe(2);
        expect(tetel('pikk2').pont).toBe(1);
        expect(tetel('aszok').pont).toBe(4);
        expect(b.ember.osszesen).toBe(11);
        expect(b.gep.osszesen).toBe(0);
    });
    it('a 2+2 profil csak a két többségi súlyt cseréli', () => {
        const ember = [...PIKKEK, 'K1', 'R1', 'T1', 'R10', ...KOROK.slice(1, 11)];
        const b = pontozzuk(ember, '2+2');
        const tetel = (k) => b.ember.tetelek.find((t) => t.kategoria === k);
        expect(tetel('kartyatobbseg').pont).toBe(2);
        expect(tetel('pikktobbseg').pont).toBe(2);
        expect(tetel('karo10').pont).toBe(2);
        expect(tetel('pikk2').pont).toBe(1);
        expect(tetel('aszok').pont).toBe(4);
        expect(b.ember.osszesen).toBe(11);
    });
    it('26–26 kártyatöbbségi holtversenyért egyik fél sem kap pontot', () => {
        const ember = [...PIKKEK, ...KOROK]; // 26 lap, minden pikk
        const b = pontozzuk(ember);
        expect(b.ember.lapszam).toBe(26);
        expect(b.gep.lapszam).toBe(26);
        expect(b.ember.tetelek.find((t) => t.kategoria === 'kartyatobbseg').pont).toBe(0);
        expect(b.gep.tetelek.find((t) => t.kategoria === 'kartyatobbseg').pont).toBe(0);
        expect(b.ember.tetelek.find((t) => t.kategoria === 'kartyatobbseg').reszletek).toContain('holtverseny');
    });
    it('pikktöbbségi holtverseny nem állhat elő: a pont mindig eldől', () => {
        for (let osztasIndex = 0; osztasIndex <= 13; osztasIndex++) {
            const ember = PIKKEK.slice(0, osztasIndex);
            const b = pontozzuk(ember);
            const emberPikk = b.ember.tetelek.find((t) => t.kategoria === 'pikktobbseg').pont;
            const gepPikk = b.gep.tetelek.find((t) => t.kategoria === 'pikktobbseg').pont;
            expect(emberPikk + gepPikk).toBe(1);
        }
    });
    it('minden tábla egy pontot ér, mindkét profilban', () => {
        const ember = [...PIKKEK];
        for (const profil of ['3+1', '2+2']) {
            const b = pontozzuk(ember, profil, { ember: 3, gep: 1 });
            expect(b.ember.tetelek.find((t) => t.kategoria === 'tablak').pont).toBe(3);
            expect(b.gep.tetelek.find((t) => t.kategoria === 'tablak').pont).toBe(1);
        }
    });
    it('a tételek összege megegyezik a bontás eredményével', () => {
        const b = pontozzuk([...PIKKEK, 'R10', 'K1'], '2+2', { ember: 2, gep: 0 });
        for (const oldal of [b.ember, b.gep]) {
            expect(oldal.tetelek.reduce((a, t) => a + t.pont, 0)).toBe(oldal.osszesen);
        }
    });
    it('a lezárt leosztásban minden alappont pontosan egyszer kerül kiosztásra', () => {
        for (let vagas = 0; vagas <= 52; vagas += 4) {
            const ember = fullDeck()
                .slice(0, vagas)
                .map((c) => c.id);
            const b = pontozzuk(ember);
            const dontetlen = b.ember.lapszam === b.gep.lapszam;
            expect(b.ember.osszesen + b.gep.osszesen).toBe(dontetlen ? 8 : 11);
        }
    });
});
describe('Biztos és osztásvégi pontok (tasks 3.8)', () => {
    it('az ászok, a káró 10, a pikk 2 és a táblák megszerzéskor biztosak', () => {
        const b = pontoz({
            gyujtott: { ember: [cardById('P1'), cardById('R10'), cardById('P2')], gep: [] },
            tablak: { ember: 1, gep: 0 },
            profil: '3+1',
            leosztasLezarult: false,
        });
        expect(b.ember.biztos).toBe(1 + 2 + 1 + 1);
        expect(b.ember.tetelek.find((t) => t.kategoria === 'kartyatobbseg').biztos).toBe(false);
    });
    it('a kártyatöbbség 27 lapnál válik visszavonhatatlanul biztossá', () => {
        const huszonhat = fullDeck()
            .slice(0, 26)
            .map((c) => c.id);
        const koztes = pontoz({
            gyujtott: { ember: huszonhat.map(cardById), gep: [] },
            tablak: { ember: 0, gep: 0 },
            profil: '3+1',
            leosztasLezarult: false,
        });
        expect(koztes.ember.tetelek.find((t) => t.kategoria === 'kartyatobbseg').biztos).toBe(false);
        const huszonhet = fullDeck()
            .slice(0, 27)
            .map((c) => c.id);
        const biztos = pontoz({
            gyujtott: { ember: huszonhet.map(cardById), gep: [] },
            tablak: { ember: 0, gep: 0 },
            profil: '3+1',
            leosztasLezarult: false,
        });
        const tetel = biztos.ember.tetelek.find((t) => t.kategoria === 'kartyatobbseg');
        expect(tetel.biztos).toBe(true);
        expect(tetel.pont).toBe(3);
    });
    it('a pikktöbbség 7 pikknél válik visszavonhatatlanul biztossá', () => {
        const hat = pontoz({
            gyujtott: { ember: PIKKEK.slice(0, 6).map(cardById), gep: [] },
            tablak: { ember: 0, gep: 0 },
            profil: '3+1',
            leosztasLezarult: false,
        });
        expect(hat.ember.tetelek.find((t) => t.kategoria === 'pikktobbseg').biztos).toBe(false);
        const het = pontoz({
            gyujtott: { ember: PIKKEK.slice(0, 7).map(cardById), gep: [] },
            tablak: { ember: 0, gep: 0 },
            profil: '3+1',
            leosztasLezarult: false,
        });
        expect(het.ember.tetelek.find((t) => t.kategoria === 'pikktobbseg').biztos).toBe(true);
    });
    it('összesíti a gyűjtött lapok pontkategóriáit', () => {
        const o = osszesit([cardById('P1'), cardById('P2'), cardById('R10'), cardById('K5')]);
        expect(o).toEqual({ lapszam: 4, pikkszam: 2, aszok: 1, karo10: true, pikk2: true });
    });
});
