import { describe, expect, it } from 'vitest';
import { epitsAllapotot } from '../domain';
import { segitsegNezet } from './segitseg';
const allapot = () => epitsAllapotot({
    kezek: { ember: ['K11', 'P4', 'T7'], gep: ['R13'] },
    asztal: ['P5', 'T6', 'R11', 'K3'],
    soronLevo: 'ember',
});
describe('Kapcsolható segítség (tasks 5.3)', () => {
    it('kikapcsolt segítségnél semmit nem fed fel', () => {
        const nezet = segitsegNezet(allapot(), 'ember', [], false);
        expect(nezet.aktiv).toBe(false);
        expect(nezet.szabalyosKezlapok).toEqual([]);
        expect(nezet.ajanlatok).toEqual([]);
        expect(nezet.szabalySzoveg).toBeNull();
    });
    it('bekapcsolt segítségnél először a szabályos kézlapokat jelöli meg', () => {
        const nezet = segitsegNezet(allapot(), 'ember', [], true);
        expect(nezet.aktiv).toBe(true);
        expect([...nezet.szabalyosKezlapok].sort()).toEqual(['K11', 'P4', 'T7']);
        // Kijelölés nélkül még nincs asztali ajánlat: fokozatos felfedés.
        expect(nezet.ajanlatok).toEqual([]);
        expect(nezet.szabalySzoveg).toContain('ütnöd kell');
    });
    it('a kijelölt kézlapokhoz megmutatja a szabályos asztali kombinációkat és az összeget', () => {
        const nezet = segitsegNezet(allapot(), 'ember', ['K11'], true);
        const keszletek = nezet.ajanlatok.map((a) => [...a.asztaliLapok].sort().join(','));
        expect(keszletek).toContain('P5,T6');
        expect(keszletek).toContain('R11');
        expect(nezet.osszegMagyarazat).toBe('kőr bubi (11) = 11');
        expect(nezet.ajanlatok[0]?.magyarazat).toContain('=');
    });
    it('ütés hiányában a lerakási lehetőséget jelzi', () => {
        const s = epitsAllapotot({
            kezek: { ember: ['P3', 'K4'], gep: ['R13'] },
            asztal: ['R13', 'T12'],
            soronLevo: 'ember',
        });
        const nezet = segitsegNezet(s, 'ember', [], true);
        expect(nezet.csakLerakas).toBe(true);
        expect(nezet.szabalyosKezlapok).toEqual([]);
        expect(nezet.szabalySzoveg).toContain('egy lapot kell leraknod');
    });
    it('nem a soron lévő fél nem kap felfedést', () => {
        const nezet = segitsegNezet(allapot(), 'gep', [], true);
        expect(nezet.szabalyosKezlapok).toEqual([]);
        expect(nezet.ajanlatok).toEqual([]);
    });
});
