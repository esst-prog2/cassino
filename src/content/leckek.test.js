import { describe, expect, it } from 'vitest';
import { bemondhato, containsMove, epitsAllapotot, leirasLapjai, moveKey, szabalyosLepesek, tryCardById, vegrehajt, } from '../domain';
import { LECKEK, LECKE_FORMATUM_VERZIO, kovetkezoLecke, leckeById } from './leckek';
const CELOK = [
    'kartyaertekek',
    'egylapos-utes',
    'tobblapos-utes',
    'kotelezo-utes',
    'tabla',
    'ujraosztas',
    'pontozas',
    'bemondas',
];
function akcioMove(akcio) {
    if (akcio.kind === 'bemondas')
        return null;
    return akcio.kind === 'utes'
        ? { kind: 'utes', kezlapok: akcio.kezlapok, asztaliLapok: akcio.asztaliLapok }
        : { kind: 'lerakas', kezlap: akcio.kezlap };
}
describe('Lecke-forgatókönyvek (tasks 5.1)', () => {
    it('a követelmény minden tanítási célját lefedi, verziózva és egyedi sorrenddel', () => {
        expect(LECKEK.length).toBeGreaterThanOrEqual(8);
        expect(LECKEK.map((l) => l.cel).sort()).toEqual([...CELOK].sort());
        expect(new Set(LECKEK.map((l) => l.id)).size).toBe(LECKEK.length);
        expect(LECKEK.map((l) => l.sorrend).sort((a, b) => a - b)).toEqual(LECKEK.map((_, i) => i + 1));
        for (const l of LECKEK)
            expect(l.verzio).toBe(LECKE_FORMATUM_VERZIO);
    });
    it('minden hivatkozott kártya érvényes és egyedi helyen van', () => {
        for (const lecke of LECKEK) {
            for (const helyzet of lecke.helyzetek) {
                const ids = leirasLapjai(helyzet.allapot);
                for (const id of ids) {
                    expect(tryCardById(id), `${lecke.id}/${helyzet.id}: ismeretlen lap ${id}`).toBeDefined();
                }
                expect(new Set(ids).size, `${lecke.id}/${helyzet.id}: ismétlődő lap`).toBe(ids.length);
            }
        }
    });
    it('minden elfogadott lépés szabályos a szabálymotor szerint', () => {
        for (const lecke of LECKEK) {
            for (const helyzet of lecke.helyzetek) {
                const state = epitsAllapotot(helyzet.allapot);
                expect(helyzet.elfogadottLepesek.length).toBeGreaterThan(0);
                for (const akcio of helyzet.elfogadottLepesek) {
                    const move = akcioMove(akcio);
                    if (move === null) {
                        expect(bemondhato(state, 'ember'), `${lecke.id}/${helyzet.id}: nem bemondható`).toBe(true);
                        continue;
                    }
                    const elerheto = szabalyosLepesek(state, 'ember');
                    expect(containsMove(elerheto, move), `${lecke.id}/${helyzet.id}: ${moveKey(move)} nem szerepel a szabályos lépések között`).toBe(true);
                }
            }
        }
    });
    it('minden elfogadott lépés végre is hajtható a motoron', () => {
        for (const lecke of LECKEK) {
            for (const helyzet of lecke.helyzetek) {
                const state = epitsAllapotot(helyzet.allapot);
                for (const akcio of helyzet.elfogadottLepesek) {
                    const eredmeny = akcio.kind === 'bemondas'
                        ? vegrehajt(state, 'ember', { type: 'bemondas' })
                        : akcio.kind === 'utes'
                            ? vegrehajt(state, 'ember', {
                                type: 'utes',
                                kezlapok: akcio.kezlapok,
                                asztaliLapok: akcio.asztaliLapok,
                            })
                            : vegrehajt(state, 'ember', { type: 'lerakas', kezlap: akcio.kezlap });
                    expect(eredmeny.ok, `${lecke.id}/${helyzet.id}`).toBe(true);
                }
            }
        }
    });
    it('minden helyzethez tartozik utasítás, magyarázat és tipp', () => {
        for (const lecke of LECKEK) {
            expect(lecke.bevezeto.length).toBeGreaterThan(20);
            for (const helyzet of lecke.helyzetek) {
                expect(helyzet.utasitas.length).toBeGreaterThan(5);
                expect(helyzet.magyarazat.length).toBeGreaterThan(10);
                expect(helyzet.tipp.length).toBeGreaterThan(5);
            }
        }
    });
    it('a lineáris tanulási út bejárható', () => {
        let aktualis = leckeById('lapertekek');
        const bejart = [];
        while (aktualis) {
            bejart.push(aktualis.id);
            aktualis = kovetkezoLecke(aktualis.id);
        }
        expect(bejart).toHaveLength(LECKEK.length);
    });
});
