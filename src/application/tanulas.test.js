import { describe, expect, it } from 'vitest';
import { LECKEK } from '../content/leckek';
import { URES_ELOREHALADAS, ervenyesElorehaladas, jatszmaBefejezve, kovetkezoElerhetoLecke, leckeAllapota, leckeTeljesitve, segitsegetKert, } from './tanulas';
const lecke = (sorrend) => LECKEK.find((l) => l.sorrend === sorrend);
describe('Tanulási előrehaladás (tasks 5.5)', () => {
    it('kezdetben csak az első lecke érhető el', () => {
        expect(leckeAllapota(URES_ELOREHALADAS, lecke(1))).toBe('elerheto');
        expect(leckeAllapota(URES_ELOREHALADAS, lecke(2))).toBe('zarolt');
        expect(kovetkezoElerhetoLecke(URES_ELOREHALADAS)?.sorrend).toBe(1);
    });
    it('a teljesített lecke feloldja a következőt', () => {
        const e = leckeTeljesitve(URES_ELOREHALADAS, lecke(1).id);
        expect(leckeAllapota(e, lecke(1))).toBe('teljesitve');
        expect(leckeAllapota(e, lecke(2))).toBe('elerheto');
        expect(leckeAllapota(e, lecke(3))).toBe('zarolt');
        expect(kovetkezoElerhetoLecke(e)?.sorrend).toBe(2);
    });
    it('ugyanazt a leckét nem jegyzi fel kétszer', () => {
        const egyszer = leckeTeljesitve(URES_ELOREHALADAS, lecke(1).id);
        expect(leckeTeljesitve(egyszer, lecke(1).id)).toBe(egyszer);
    });
    it('számolja az igénybe vett segítségeket', () => {
        const e = segitsegetKert(segitsegetKert(URES_ELOREHALADAS));
        expect(e.igenybeVettSegitsegek).toBe(2);
    });
    it('csak a kikapcsolt segítséggel befejezett játszmákat számolja', () => {
        let e = jatszmaBefejezve(URES_ELOREHALADAS, true);
        expect(e.segitsegNelkulBefejezettJatszmak).toBe(0);
        e = jatszmaBefejezve(e, false);
        expect(e.segitsegNelkulBefejezettJatszmak).toBe(1);
    });
    it('a törölt előrehaladás után az alkalmazás használható marad', () => {
        const teli = jatszmaBefejezve(leckeTeljesitve(URES_ELOREHALADAS, lecke(1).id), false);
        expect(teli.teljesitettLeckek).toHaveLength(1);
        const torolt = URES_ELOREHALADAS;
        expect(leckeAllapota(torolt, lecke(1))).toBe('elerheto');
        expect(kovetkezoElerhetoLecke(torolt)).toBeDefined();
    });
    it('a sérült rekordot elutasítja', () => {
        expect(ervenyesElorehaladas(null)).toBeNull();
        expect(ervenyesElorehaladas({ verzio: 2, teljesitettLeckek: [] })).toBeNull();
        expect(ervenyesElorehaladas({ ...URES_ELOREHALADAS, teljesitettLeckek: [1] })).toBeNull();
        expect(ervenyesElorehaladas({ ...URES_ELOREHALADAS })).toEqual(URES_ELOREHALADAS);
    });
});
