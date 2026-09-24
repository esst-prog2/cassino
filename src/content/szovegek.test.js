import { describe, expect, it } from 'vitest';
import { REASON_CODE_LISTA, epitsAllapotot, vegrehajt } from '../domain';
import { ELUTASITAS_SZOVEGEK, elutasitasSzovege } from './szovegek';
describe('Magyar magyarázat minden okkódhoz (tasks 5.2)', () => {
    it('minden reason code-hoz tartozik magyar szöveg', () => {
        for (const kod of REASON_CODE_LISTA) {
            const szoveg = ELUTASITAS_SZOVEGEK[kod];
            expect(szoveg, `hiányzó szöveg: ${kod}`).toBeDefined();
            expect(szoveg.cim.length).toBeGreaterThan(5);
            expect(szoveg.reszletek({}).length).toBeGreaterThan(10);
        }
    });
    it('a megjelenített szöveg nem tartalmaz nyers hibakódot', () => {
        for (const kod of REASON_CODE_LISTA) {
            const szoveg = elutasitasSzovege(kod, { kezOsszeg: 12, asztalOsszeg: 9, darab: 4 });
            expect(szoveg).not.toContain('_');
            expect(szoveg).not.toMatch(/[A-Z]{3,}_/);
            expect(szoveg).not.toContain('undefined');
        }
    });
    it('a szövegek a nincs-ilyen-szöveg esetet nem rejtik el: minden elutasítás lefordul', () => {
        const state = epitsAllapotot({
            kezek: { ember: ['P9', 'K2'], gep: ['R13'] },
            asztal: ['R9', 'T7'],
            soronLevo: 'ember',
        });
        const parancsok = [
            { type: 'lerakas', kezlap: 'K2' },
            { type: 'utes', kezlapok: ['P9'], asztaliLapok: ['T7'] },
            { type: 'utes', kezlapok: [], asztaliLapok: [] },
            { type: 'bemondas' },
        ];
        for (const parancs of parancsok) {
            const e = vegrehajt(state, 'ember', parancs);
            if (e.ok)
                continue;
            const szoveg = elutasitasSzovege(e.reason, e.reszletek);
            expect(szoveg).not.toContain(e.reason);
            expect(szoveg.length).toBeGreaterThan(20);
        }
    });
});
