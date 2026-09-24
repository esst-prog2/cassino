import { describe, expect, it } from 'vitest';
import { OSSZEHASONLITASI_MEZOK, VALTOZATOK, valtozatById } from './valtozatok';
describe('Szabályváltozat-ismertetők (tasks 5.4)', () => {
    it('a magyar mellett legalább négy nemzetközi változatot ismertet', () => {
        const idk = VALTOZATOK.map((v) => v.id);
        expect(idk).toContain('magyar');
        expect(idk).toContain('angol-amerikai');
        expect(idk).toContain('royal');
        expect(idk).toContain('nordic');
        expect(idk).toContain('krypkasino');
    });
    it('minden változat kitölti a kötelező összehasonlítási mezőket', () => {
        for (const valtozat of VALTOZATOK) {
            for (const mezo of OSSZEHASONLITASI_MEZOK) {
                expect(valtozat.mezok[mezo], `${valtozat.id}/${mezo}`).toBeTruthy();
                expect(valtozat.mezok[mezo].length, `${valtozat.id}/${mezo}`).toBeGreaterThan(5);
            }
            expect(valtozat.osszefoglalo.length).toBeGreaterThan(20);
        }
    });
    it('minden ismertetőhöz tartozik forráshivatkozás címmel és elérhetőséggel', () => {
        for (const valtozat of VALTOZATOK) {
            expect(valtozat.forrasok.length).toBeGreaterThan(0);
            for (const forras of valtozat.forrasok) {
                expect(forras.cim.length).toBeGreaterThan(3);
                expect(forras.hely).toMatch(/^https?:\/\//);
            }
        }
    });
    it('csak a magyar változat játszható, a nemzetköziek csak ismertetők', () => {
        expect(valtozatById('magyar')?.jatszhatosag).toBe('jatszhato');
        expect(valtozatById('magyar')?.profilok).toEqual(['3+1', '2+2']);
        for (const valtozat of VALTOZATOK.filter((v) => v.id !== 'magyar')) {
            expect(valtozat.jatszhatosag).toBe('csak-ismerteto');
            expect(valtozat.profilok).toBeUndefined();
        }
    });
    it('a magyar ismertető jelzi a tudatos eltérést a 3+2 leírástól', () => {
        expect(valtozatById('magyar')?.megjegyzes).toContain('3+1');
        expect(valtozatById('magyar')?.megjegyzes).toContain('3+2');
    });
});
