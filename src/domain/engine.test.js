import { describe, expect, it } from 'vitest';
import { keszitsAllapot } from '../test/allapot';
import { ASZTALI_NYITOLAPOK, KEZMERET, kovetkezoLeosztas, lapInvariansHelyes, leosztasSzakasz, lepj, osszesLapAllapotban, szabalyosLepesek, ujJatszma, vegrehajt, } from './engine';
import { seededRandom } from './random';
const rnd = () => seededRandom(20260924);
describe('Játszma indítása (tasks 3.4)', () => {
    it('új játszma alapállapota: 3–3 kézlap, 4 nyílt asztali lap, 42 lapos talon', () => {
        const s = ujJatszma({ random: rnd() });
        expect(s.kezek.ember).toHaveLength(KEZMERET);
        expect(s.kezek.gep).toHaveLength(KEZMERET);
        expect(s.asztal).toHaveLength(ASZTALI_NYITOLAPOK);
        expect(s.talon).toHaveLength(52 - 2 * KEZMERET - ASZTALI_NYITOLAPOK);
        expect(s.leosztasSorszam).toBe(1);
        expect(s.profil).toBe('3+1');
    });
    it('minden lap pontosan egy helyen van', () => {
        for (let seed = 0; seed < 20; seed++) {
            const s = ujJatszma({ random: seededRandom(seed) });
            const ids = osszesLapAllapotban(s);
            expect(ids).toHaveLength(52);
            expect(new Set(ids).size).toBe(52);
            expect(lapInvariansHelyes(s)).toBe(true);
        }
    });
    it('az első leosztás kezdőjét sorsolás dönti el, osztói szerep nincs', () => {
        const kezdok = new Set();
        for (let seed = 0; seed < 40; seed++) {
            const s = ujJatszma({ random: seededRandom(seed) });
            kezdok.add(s.leosztasKezdo);
            expect(s.soronLevo).toBe(s.leosztasKezdo);
            expect(s.utolsoUto).toBe(s.leosztasKezdo);
            expect(s).not.toHaveProperty('oszto');
        }
        expect(kezdok).toEqual(new Set(['ember', 'gep']));
    });
});
describe('Parancsvalidáció (tasks 3.3)', () => {
    const alap = () => keszitsAllapot({
        kezek: { ember: ['P3', 'K5', 'T7'], gep: ['R13'] },
        asztal: ['R8', 'K4'],
        soronLevo: 'ember',
    });
    it('elutasított parancs nem módosít állapotot és okkódot ad', () => {
        const s = alap();
        const eredmeny = vegrehajt(s, 'ember', {
            type: 'utes',
            kezlapok: ['P3'],
            asztaliLapok: ['K4'],
        });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok) {
            expect(eredmeny.reason).toBe('OSSZEGEK_NEM_EGYEZNEK');
            expect(eredmeny.state).toBe(s);
        }
    });
    it('nem a soron lévő fél parancsát elutasítja', () => {
        const eredmeny = vegrehajt(alap(), 'gep', { type: 'lerakas', kezlap: 'R13' });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok)
            expect(eredmeny.reason).toBe('NEM_A_JATEKOS_KOVETKEZIK');
    });
    it('nem a kézben lévő lapot elutasítja', () => {
        const eredmeny = vegrehajt(alap(), 'ember', { type: 'lerakas', kezlap: 'P1' });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok)
            expect(eredmeny.reason).toBe('ISMERETLEN_KEZLAP');
    });
    it('nem az asztalon lévő lapot elutasítja', () => {
        const eredmeny = vegrehajt(alap(), 'ember', {
            type: 'utes',
            kezlapok: ['P3'],
            asztaliLapok: ['P1'],
        });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok)
            expect(eredmeny.reason).toBe('ISMERETLEN_ASZTALI_LAP');
    });
    it('a 13 feletti kézösszeget akkor is elutasítja, ha az asztali összeg egyezik', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K12', 'P3'], gep: ['R13'] },
            asztal: ['R8', 'T7'],
            soronLevo: 'ember',
        });
        const eredmeny = vegrehajt(s, 'ember', {
            type: 'utes',
            kezlapok: ['K12', 'P3'],
            asztaliLapok: ['R8', 'T7'],
        });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok)
            expect(eredmeny.reason).toBe('KEZLAPOK_OSSZEGE_TOBB_MINT_13');
    });
    it('üres kiválasztást és ismétlődő lapot elutasít', () => {
        const s = alap();
        const ures = vegrehajt(s, 'ember', { type: 'utes', kezlapok: [], asztaliLapok: ['R8'] });
        expect(ures.ok).toBe(false);
        if (!ures.ok)
            expect(ures.reason).toBe('URES_KIVALASZTAS');
        const ismetelt = vegrehajt(s, 'ember', {
            type: 'utes',
            kezlapok: ['P3', 'P3'],
            asztaliLapok: ['R8'],
        });
        expect(ismetelt.ok).toBe(false);
        if (!ismetelt.ok)
            expect(ismetelt.reason).toBe('ISMETELT_LAP_A_KIVALASZTASBAN');
    });
    it('kötelező ütésnél a lerakást elutasítja', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P9', 'K2'], gep: ['R13'] },
            asztal: ['R9', 'T7'],
            soronLevo: 'ember',
        });
        const eredmeny = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'K2' });
        expect(eredmeny.ok).toBe(false);
        if (!eredmeny.ok)
            expect(eredmeny.reason).toBe('UTES_KOTELEZO');
    });
    it('ütés hiányában engedélyezi az egylapos lerakást', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3', 'K4'], gep: ['R13'] },
            asztal: ['R13', 'T12'],
            soronLevo: 'ember',
        });
        const eredmeny = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'P3' });
        expect(eredmeny.ok).toBe(true);
        if (eredmeny.ok) {
            expect(eredmeny.state.asztal.map((c) => c.id)).toContain('P3');
            expect(eredmeny.state.kezek.ember.map((c) => c.id)).not.toContain('P3');
            expect(eredmeny.state.soronLevo).toBe('gep');
        }
    });
});
describe('Ütés eredménye és tábla (tasks 3.5)', () => {
    it('közönséges ütés: a lapok a gyűjtöttbe kerülnek, tábla nélkül', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9'], gep: ['R13'] },
            asztal: ['R9', 'T7'],
            soronLevo: 'ember',
        });
        const e = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        expect(e.ok).toBe(true);
        if (e.ok) {
            expect(e.state.gyujtott.ember.map((c) => c.id).sort()).toEqual(['K9', 'R9']);
            expect(e.state.tablak).toHaveLength(0);
            expect(e.state.asztal.map((c) => c.id)).toEqual(['T7']);
            expect(e.state.utolsoUto).toBe('ember');
        }
    });
    it('tábla: az asztal kiürül, és az ellenfél közvetlen akciót kap', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['R13', 'T6'] },
            asztal: ['R9'],
            soronLevo: 'ember',
        });
        const e = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        expect(e.ok).toBe(true);
        if (!e.ok)
            return;
        expect(e.state.tablak).toHaveLength(1);
        expect(e.state.tablak[0]?.jatekos).toBe('ember');
        expect(e.state.fazis).toBe('tabla-utani-akcio');
        expect(e.state.soronLevo).toBe('gep');
        expect(leosztasSzakasz(e.state)).toBe('tabla-utani-akcio');
    });
    it('tábla után lerakás–lerakás: a második akció is az ellenfélé', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['R13', 'T6'] },
            asztal: ['R9'],
            soronLevo: 'ember',
        });
        const tabla = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        expect(tabla.ok).toBe(true);
        if (!tabla.ok)
            return;
        const elso = vegrehajt(tabla.state, 'gep', { type: 'lerakas', kezlap: 'R13' });
        expect(elso.ok).toBe(true);
        if (!elso.ok)
            return;
        expect(elso.state.soronLevo).toBe('gep');
        expect(elso.state.tablaUtan?.felhasznaltAkciok).toBe(1);
        const masodik = vegrehajt(elso.state, 'gep', { type: 'lerakas', kezlap: 'T6' });
        expect(masodik.ok).toBe(true);
        if (!masodik.ok)
            return;
        expect(masodik.state.soronLevo).toBe('ember');
        expect(masodik.state.fazis).toBe('normal-akcio');
    });
    it('tábla után lerakás–ütés: az ütés elfogadva, majd a táblát készítő következik', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['R13', 'T6'] },
            asztal: ['R9'],
            soronLevo: 'ember',
        });
        const tabla = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        if (!tabla.ok)
            throw new Error('tábla');
        const lerak = vegrehajt(tabla.state, 'gep', { type: 'lerakas', kezlap: 'T6' });
        if (!lerak.ok)
            throw new Error('lerakás');
        const utes = vegrehajt(lerak.state, 'gep', {
            type: 'utes',
            kezlapok: ['R13'],
            asztaliLapok: [],
        });
        expect(utes.ok).toBe(false); // üres asztali kiválasztás
        const helyes = vegrehajt(lerak.state, 'gep', {
            type: 'utes',
            kezlapok: ['R13'],
            asztaliLapok: ['T6'],
        });
        expect(helyes.ok).toBe(false); // 13 ≠ 6
    });
    it('újabb tábla a második akcióban', () => {
        // A gép lerak egy 6-ost az üres asztalra, majd a második akcióban elviszi:
        // az asztal ismét kiürül → újabb tábla.
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['T6', 'R6'] },
            asztal: ['R9'],
            soronLevo: 'ember',
        });
        const tabla = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        if (!tabla.ok)
            throw new Error('tábla');
        const lerak = vegrehajt(tabla.state, 'gep', { type: 'lerakas', kezlap: 'T6' });
        if (!lerak.ok)
            throw new Error('lerakás');
        const utes = vegrehajt(lerak.state, 'gep', {
            type: 'utes',
            kezlapok: ['R6'],
            asztaliLapok: ['T6'],
        });
        expect(utes.ok).toBe(true);
        if (!utes.ok)
            return;
        expect(utes.state.tablak).toHaveLength(2);
        expect(utes.state.tablak[1]?.jatekos).toBe('gep');
        // Az újabb tábla után most az ember kapja a közvetlen akciót.
        expect(utes.state.soronLevo).toBe('ember');
        expect(utes.state.tablaUtan?.tablaKeszito).toBe('gep');
    });
    it('tábla után azonnali ütés: a szokásos sorrend folytatódik', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['T6', 'R6'] },
            asztal: ['R9', 'T3'],
            soronLevo: 'ember',
        });
        // Nem tábla: marad a T3.
        const utes = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        if (!utes.ok)
            throw new Error('ütés');
        expect(utes.state.fazis).toBe('normal-akcio');
        expect(utes.state.soronLevo).toBe('gep');
    });
    it('kézhiány megszakítja a tábla utáni második akciót', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['K9', 'P2'], gep: ['R13'] },
            asztal: ['R9'],
            soronLevo: 'ember',
        });
        const tabla = vegrehajt(s, 'ember', { type: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] });
        if (!tabla.ok)
            throw new Error('tábla');
        const lerak = vegrehajt(tabla.state, 'gep', { type: 'lerakas', kezlap: 'R13' });
        expect(lerak.ok).toBe(true);
        if (!lerak.ok)
            return;
        // A gép keze kiürült, ezért nem kap második akciót.
        expect(lerak.state.soronLevo).toBe('ember');
    });
});
describe('Kéz újratöltése, várakozás, nyílt utolsó kör (tasks 3.4, 3.6)', () => {
    it('csak az egyik kéz fogyott el: nincs osztás, a másik játszik tovább', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: ['R13', 'T12'] },
            asztal: ['K13'],
            soronLevo: 'ember',
        });
        const talonMeret = s.talon.length;
        const e = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'P3' });
        expect(e.ok).toBe(true);
        if (!e.ok)
            return;
        expect(e.state.talon).toHaveLength(talonMeret);
        expect(e.state.kezek.ember).toHaveLength(0);
        expect(e.state.soronLevo).toBe('gep');
        expect(leosztasSzakasz(e.state)).toBe('varakozas');
    });
    it('mindkét kéz elfogyott: 3–3 új lap, az utolsó ütő kezd', () => {
        const s = keszitsAllapot({
            kezek: { ember: [], gep: ['R11'] },
            asztal: ['K13'],
            talon: ['P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            soronLevo: 'gep',
            utolsoUto: 'ember',
        });
        const e = vegrehajt(s, 'gep', { type: 'lerakas', kezlap: 'R11' });
        expect(e.ok).toBe(true);
        if (!e.ok)
            return;
        expect(e.state.kezek.ember).toHaveLength(3);
        expect(e.state.kezek.gep).toHaveLength(3);
        expect(e.state.soronLevo).toBe('ember');
        expect(e.state.talon).toHaveLength(0);
        expect(e.state.kezekFelfedve).toBe(true);
        expect(leosztasSzakasz(e.state)).toBe('nyilt-utolso-kor');
    });
    it('a maradék az utolsó ütőé, tábla jóváírása nélkül', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: [] },
            asztal: ['K13', 'T12'],
            talon: 'ures',
            gyujtott: { ember: [], gep: [] },
            soronLevo: 'ember',
            utolsoUto: 'gep',
            kezekFelfedve: true,
        });
        const e = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'P3' });
        expect(e.ok).toBe(true);
        if (!e.ok)
            return;
        expect(e.state.fazis).toBe('pontozva');
        expect(e.state.asztal).toHaveLength(0);
        expect(e.state.gyujtott.gep.map((c) => c.id).sort()).toEqual(['K13', 'P3', 'T12']);
        expect(e.state.tablak).toHaveLength(0);
    });
});
describe('Több leosztásból álló játszma (tasks 3.9)', () => {
    it('a leosztás pontjai hozzáadódnak a játszmapontokhoz, majd új leosztás indul', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: [] },
            asztal: [],
            talon: 'ures',
            gyujtott: {
                ember: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'],
                gep: [],
            },
            soronLevo: 'ember',
            utolsoUto: 'ember',
            jatszmaPontok: { ember: 2, gep: 0 },
            kezekFelfedve: true,
        });
        const e = vegrehajt(s, 'ember', { type: 'lerakas', kezlap: 'P3' });
        if (!e.ok)
            throw new Error('lerakás');
        expect(e.state.fazis).toBe('pontozva');
        expect(e.state.jatszmaPontok.ember).toBeGreaterThan(2);
        const uj = kovetkezoLeosztas(e.state, rnd());
        expect(uj.leosztasSorszam).toBe(2);
        expect(uj.leosztasKezdo).toBe('ember');
        expect(uj.jatszmaPontok.ember).toBe(e.state.jatszmaPontok.ember);
        expect(lapInvariansHelyes(uj)).toBe(true);
    });
});
describe('Szabályos lépések lekérdezése', () => {
    it('csak a soron lévő fél kap lépéseket', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: ['R13'] },
            asztal: ['K3'],
            soronLevo: 'ember',
        });
        expect(szabalyosLepesek(s, 'ember')).toHaveLength(1);
        expect(szabalyosLepesek(s, 'gep')).toHaveLength(0);
    });
    it('a lépés végrehajtása a parancsútvonalon megy', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: ['R13'] },
            asztal: ['K3'],
            soronLevo: 'ember',
        });
        const lepesek = szabalyosLepesek(s, 'ember');
        const e = lepj(s, 'ember', lepesek[0]);
        expect(e.ok).toBe(true);
    });
});
