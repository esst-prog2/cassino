import { describe, expect, it } from 'vitest';
import { keszitsAllapot } from '../test/allapot';
import { seededRandom, ujJatszma } from '../domain';
import { keszitsNezetet } from './nezet';
describe('Játékosnézet — tisztességes bemenet (tasks 4.1)', () => {
    const allapot = () => keszitsAllapot({
        kezek: { ember: ['P1', 'K2', 'R3'], gep: ['T4', 'P5', 'K6'] },
        asztal: ['R7', 'T8'],
        gyujtott: { ember: ['P9', 'K9'], gep: ['R11', 'T11'] },
        soronLevo: 'gep',
    });
    it('nem tartalmazza az emberi kéz lapjait', () => {
        const nezet = keszitsNezetet(allapot(), 'gep');
        const szoveg = JSON.stringify(nezet);
        for (const id of ['P1', 'K2', 'R3']) {
            expect(szoveg).not.toContain(`"${id}"`);
        }
        expect(nezet.ellenfelKez).toBeNull();
        expect(nezet.ellenfelKezMeret).toBe(3);
    });
    it('nem tartalmazza a talon sorrendjét, csak a hátralévő lapok számát', () => {
        const s = allapot();
        const nezet = keszitsNezetet(s, 'gep');
        const szoveg = JSON.stringify(nezet);
        for (const lap of s.talon) {
            expect(szoveg).not.toContain(`"${lap.id}"`);
        }
        expect(nezet.talonMaradek).toBe(s.talon.length);
    });
    it('nem tartalmaz lapmemóriát: a már elvitt lapokat sem', () => {
        const s = allapot();
        const nezet = keszitsNezetet(s, 'gep');
        const szoveg = JSON.stringify(nezet);
        for (const id of ['P9', 'K9', 'R11', 'T11']) {
            expect(szoveg).not.toContain(`"${id}"`);
        }
        // Csak összesített pontállás, nem lapnyilvántartás.
        expect(nezet.pontallas.sajat.lapszam).toBe(2);
        expect(nezet.pontallas.ellenfel.lapszam).toBe(2);
    });
    it('a saját kezet és a nyilvános asztalt tartalmazza', () => {
        const nezet = keszitsNezetet(allapot(), 'gep');
        expect(nezet.kez.map((c) => c.id)).toEqual(['T4', 'P5', 'K6']);
        expect(nezet.asztal.map((c) => c.id)).toEqual(['R7', 'T8']);
        expect(nezet.profil).toBe('3+1');
    });
    it('a nyílt utolsó körben az ellenfél keze már nyilvános', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['T4'] },
            asztal: ['R7'],
            talon: 'ures',
            kezekFelfedve: true,
            soronLevo: 'gep',
        });
        const nezet = keszitsNezetet(s, 'gep');
        expect(nezet.ellenfelKez?.map((c) => c.id)).toEqual(['P1']);
    });
    it('ugyanabból az állapotból mindig ugyanazt a nézetet adja', () => {
        const s = ujJatszma({ random: seededRandom(11) });
        expect(keszitsNezetet(s, 'gep')).toEqual(keszitsNezetet(s, 'gep'));
    });
});
