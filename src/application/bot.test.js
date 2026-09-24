import { describe, expect, it } from 'vitest';
import { keszitsAllapot } from '../test/allapot';
import { containsMove, kovetkezoLeosztas, lapInvariansHelyes, legalMoves, lepj, moveKey, seededRandom, szabalyosLepesek, ujJatszma, vegrehajt, bemondhato, } from '../domain';
import { BOT_SZINTEK, botLepes, normalErtekeles } from './bot';
import { keszitsNezetet } from './nezet';
const rnd = () => seededRandom(2026);
function dontes(s, szint, segitseg = true) {
    return botLepes(keszitsNezetet(s, 'gep'), { szint, random: rnd(), segitseg });
}
describe('Mindig szabályos gépi lépés (tasks 4.2, 4.3)', () => {
    it('ha van ütése, nem próbál lerakni', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['T9', 'K2'] },
            asztal: ['R9', 'P7'],
            soronLevo: 'gep',
        });
        for (const szint of BOT_SZINTEK) {
            const d = dontes(s, szint);
            expect(d.move.kind).toBe('utes');
            expect(containsMove(szabalyosLepesek(s, 'gep'), d.move)).toBe(true);
        }
    });
    it('ha nincs ütése, pontosan egy kézlapot helyez az asztalra', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['T3', 'K4'] },
            asztal: ['R13', 'P12'],
            soronLevo: 'gep',
        });
        for (const szint of BOT_SZINTEK) {
            const d = dontes(s, szint);
            expect(d.move.kind).toBe('lerakas');
            const e = lepj(s, 'gep', d.move);
            expect(e.ok).toBe(true);
            if (e.ok)
                expect(e.state.kezek.gep).toHaveLength(1);
        }
    });
});
describe('Oktató szint (tasks 4.2)', () => {
    it('reprodukálható: ugyanabból az állapotból mindig ugyanazt választja', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['T9', 'K4', 'R5'] },
            asztal: ['R9', 'P4', 'T5', 'K3'],
            soronLevo: 'gep',
        });
        const elso = moveKey(dontes(s, 'oktato').move);
        for (let i = 0; i < 10; i++) {
            expect(moveKey(dontes(s, 'oktato').move)).toBe(elso);
        }
    });
    it('bekapcsolt segítségnél magyarázatot ad az értékegyezésről', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['K11'] },
            asztal: ['R5', 'T6', 'P13'],
            soronLevo: 'gep',
        });
        const d = dontes(s, 'oktato', true);
        expect(d.magyarazat).not.toBeNull();
        expect(d.magyarazat?.osszeg).toBe(11);
        expect(d.magyarazat?.kezlapok).toEqual(['kőr bubi']);
        expect([...(d.magyarazat?.asztaliLapok ?? [])].sort()).toEqual(['káró ötös', 'treff hatos']);
    });
    it('kikapcsolt segítségnél az oktató szint sem magyaráz', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['K11'] },
            asztal: ['R5', 'T6'],
            soronLevo: 'gep',
        });
        expect(dontes(s, 'oktato', false).magyarazat).toBeNull();
        // A választott lépés ugyanaz marad.
        expect(moveKey(dontes(s, 'oktato', false).move)).toBe(moveKey(dontes(s, 'oktato', true).move));
    });
    it('a normál szint soha nem fűz magyarázatot', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['K11'] },
            asztal: ['R5', 'T6'],
            soronLevo: 'gep',
        });
        expect(dontes(s, 'normal', true).magyarazat).toBeNull();
    });
    it('a táblát eredményező ütést előnyben részesíti', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['K9', 'T3'] },
            asztal: ['R9', 'K3'],
            soronLevo: 'gep',
        });
        // 9-essel a 9-est elvinni nem tábla; 3-assal a 3-ast elvinni sem.
        // Együtt nem megy: két külön akció. A 9+3 = 12 viszont elviszi mindkettőt → tábla.
        const d = dontes(s, 'oktato');
        expect(d.move.kind).toBe('utes');
        if (d.move.kind === 'utes') {
            expect([...d.move.asztaliLapok].sort()).toEqual(['K3', 'R9']);
        }
        expect(d.magyarazat?.tabla).toBe(true);
    });
});
describe('Normál szint (tasks 4.3)', () => {
    it('a pontszerző ütést részesíti előnyben', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: ['K10', 'T10'] },
            asztal: ['R10', 'P10', 'K4', 'T7'],
            soronLevo: 'gep',
        });
        const d = dontes(s, 'normal');
        expect(d.move.kind).toBe('utes');
        if (d.move.kind === 'utes') {
            // A káró 10 két pontot ér, ezért azt viszi el.
            expect(d.move.asztaliLapok).toContain('R10');
        }
    });
    it('az ászt tartalmazó ütés értékesebb, mint az ugyanolyan méretű pont nélküli', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P3'], gep: ['K1', 'T6'] },
            asztal: ['R1', 'P6'],
            soronLevo: 'gep',
        });
        const nezet = keszitsNezetet(s, 'gep');
        const lepesek = legalMoves(nezet.kez, nezet.asztal);
        const aszUtes = lepesek.find((m) => moveKey(m) === 'utes:K1|R1');
        const hatosUtes = lepesek.find((m) => moveKey(m) === 'utes:T6|P6');
        expect(normalErtekeles(nezet, aszUtes)).toBeGreaterThan(normalErtekeles(nezet, hatosUtes));
    });
    it('a két szint elkülönül: van állapot, ahol másképp döntenek', () => {
        let elteres = 0;
        for (let seed = 0; seed < 60; seed++) {
            const s = ujJatszma({ random: seededRandom(seed), kezdo: 'gep' });
            const oktato = moveKey(dontes(s, 'oktato').move);
            const normal = moveKey(dontes(s, 'normal').move);
            if (oktato !== normal)
                elteres++;
        }
        expect(elteres).toBeGreaterThan(0);
    });
    it('azonos értékelésű lépések közül változatosan választ', () => {
        const s = keszitsAllapot({
            kezek: { ember: ['P1'], gep: ['K5', 'T5'] },
            asztal: ['R5', 'K9'],
            soronLevo: 'gep',
        });
        const nezet = keszitsNezetet(s, 'gep');
        const valasztasok = new Set();
        const random = seededRandom(3);
        for (let i = 0; i < 40; i++) {
            valasztasok.add(moveKey(botLepes(nezet, { szint: 'normal', random, segitseg: false }).move));
        }
        expect(valasztasok.size).toBeGreaterThan(1);
    });
});
describe('Sokállapotos bot-szimuláció és válaszidő (tasks 4.4)', () => {
    it('minden botválasztás szerepel a legalMoves eredményében, és a lapinvariáns áll', () => {
        for (const szint of BOT_SZINTEK) {
            for (let seed = 0; seed < 12; seed++) {
                const random = seededRandom(seed + 500);
                let s = ujJatszma({ random, kezdo: 'gep' });
                let lepesek = 0;
                while (s.gyoztes === null && lepesek < 800) {
                    if (bemondhato(s, 'gep')) {
                        const b = vegrehajt(s, 'gep', { type: 'bemondas' });
                        if (b.ok)
                            s = b.state;
                        break;
                    }
                    if (bemondhato(s, 'ember')) {
                        const b = vegrehajt(s, 'ember', { type: 'bemondas' });
                        if (b.ok)
                            s = b.state;
                        break;
                    }
                    if (s.fazis === 'pontozva') {
                        s = kovetkezoLeosztas(s, random);
                        continue;
                    }
                    const soron = s.soronLevo;
                    const elerheto = szabalyosLepesek(s, soron);
                    const d = botLepes(keszitsNezetet(s, soron), { szint, random, segitseg: false });
                    expect(containsMove(elerheto, d.move)).toBe(true);
                    const e = lepj(s, soron, d.move);
                    expect(e.ok).toBe(true);
                    if (!e.ok)
                        throw new Error(e.reason);
                    s = e.state;
                    expect(lapInvariansHelyes(s)).toBe(true);
                    lepesek++;
                }
                expect(lepesek).toBeGreaterThan(0);
            }
        }
    });
    it('a döntés a célmobilra szánt egy másodperces kereten belül marad', () => {
        const random = seededRandom(99);
        let s = ujJatszma({ random, kezdo: 'gep' });
        let legrosszabb = 0;
        for (let i = 0; i < 400; i++) {
            if (s.gyoztes !== null)
                break;
            if (s.fazis === 'pontozva') {
                s = kovetkezoLeosztas(s, random);
                continue;
            }
            const soron = s.soronLevo;
            const nezet = keszitsNezetet(s, soron);
            const kezdes = performance.now();
            const d = botLepes(nezet, { szint: 'normal', random, segitseg: false });
            legrosszabb = Math.max(legrosszabb, performance.now() - kezdes);
            const e = lepj(s, soron, d.move);
            if (!e.ok)
                throw new Error(e.reason);
            s = e.state;
        }
        expect(legrosszabb).toBeLessThan(1000);
    });
});
