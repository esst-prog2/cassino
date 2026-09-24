import { describe, expect, it } from 'vitest';
import { ALAP_BEALLITASOK, URES_ELOREHALADAS, leckeTeljesitve } from '../application';
import { lapInvariansHelyes, seededRandom, ujJatszma, vegrehajt } from '../domain';
import { URES_STATISZTIKA, keszitsTarolokat, kulcs } from './index';
import { memoriaTar } from './tarolo';
describe('Verziózott helyi adattár (tasks 7.1)', () => {
    it('a négy rekord egymástól függetlenül menthető és visszaolvasható', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        const jatszma = ujJatszma({ random: seededRandom(5) });
        expect(t.jatszma.ir(jatszma).status).toBe('ok');
        expect(t.beallitasok.ir({ ...ALAP_BEALLITASOK, profil: '2+2' }).status).toBe('ok');
        expect(t.tanulas.ir(leckeTeljesitve(URES_ELOREHALADAS, 'lapertekek')).status).toBe('ok');
        expect(t.statisztika.ir({ ...URES_STATISZTIKA, jatszottJatszmak: 3 }).status).toBe('ok');
        const olvasott = t.jatszma.olvas();
        expect(olvasott.status).toBe('ok');
        if (olvasott.status === 'ok') {
            expect(olvasott.adat.talon.map((c) => c.id)).toEqual(jatszma.talon.map((c) => c.id));
            expect(olvasott.adat.kezek.ember.map((c) => c.id)).toEqual(jatszma.kezek.ember.map((c) => c.id));
            expect(lapInvariansHelyes(olvasott.adat)).toBe(true);
        }
        const beallitasok = t.beallitasok.olvas();
        expect(beallitasok.status === 'ok' && beallitasok.adat.profil).toBe('2+2');
        const tanulas = t.tanulas.olvas();
        expect(tanulas.status === 'ok' && tanulas.adat.teljesitettLeckek).toEqual(['lapertekek']);
    });
    it('a mentés–visszatöltés körút megőrzi a játszma állapotát játék közben is', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        let s = ujJatszma({ random: seededRandom(9), kezdo: 'ember' });
        // Néhány lépés után mentünk.
        for (let i = 0; i < 3; i++) {
            const lap = s.kezek[s.soronLevo][0];
            if (!lap)
                break;
            const e = vegrehajt(s, s.soronLevo, { type: 'lerakas', kezlap: lap.id });
            if (e.ok)
                s = e.state;
        }
        t.jatszma.ir(s);
        const vissza = t.jatszma.olvas();
        expect(vissza.status).toBe('ok');
        if (vissza.status !== 'ok')
            return;
        expect(vissza.adat.soronLevo).toBe(s.soronLevo);
        expect(vissza.adat.jatszmaPontok).toEqual(s.jatszmaPontok);
        expect(vissza.adat.asztal.map((c) => c.id)).toEqual(s.asztal.map((c) => c.id));
        expect(vissza.adat.fazis).toBe(s.fazis);
    });
    it('ismeretlen verziójú mentést nem alkalmaz', () => {
        const tar = memoriaTar();
        tar.setItem(kulcs('jatszma'), JSON.stringify({ verzio: 99, adat: {} }));
        const t = keszitsTarolokat(tar);
        const eredmeny = t.jatszma.olvas();
        expect(eredmeny.status).toBe('nem-kompatibilis');
        if (eredmeny.status === 'nem-kompatibilis')
            expect(eredmeny.ok).toContain('99');
    });
    it('sérült JSON-t nem alkalmaz', () => {
        const tar = memoriaTar();
        tar.setItem(kulcs('beallitasok'), '{nem json');
        const t = keszitsTarolokat(tar);
        expect(t.beallitasok.olvas().status).toBe('nem-kompatibilis');
    });
    it('hiányos sémájú játszmamentést nem alkalmaz (nem futtat részleges állapotot)', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        const jatszma = ujJatszma({ random: seededRandom(3) });
        t.jatszma.ir(jatszma);
        const nyers = JSON.parse(tar.getItem(kulcs('jatszma')));
        // Egy lap eltűnik: az 52 lapos invariáns sérül.
        nyers.adat.talon = nyers.adat.talon.slice(1);
        tar.setItem(kulcs('jatszma'), JSON.stringify(nyers));
        expect(t.jatszma.olvas().status).toBe('nem-kompatibilis');
    });
    it('ismeretlen kártyaazonosítót tartalmazó mentést nem alkalmaz', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        t.jatszma.ir(ujJatszma({ random: seededRandom(3) }));
        const nyers = JSON.parse(tar.getItem(kulcs('jatszma')));
        nyers.adat.talon[0] = 'X99';
        tar.setItem(kulcs('jatszma'), JSON.stringify(nyers));
        expect(t.jatszma.olvas().status).toBe('nem-kompatibilis');
    });
    it('a nem létező rekord „nincs” státusszal tér vissza', () => {
        const t = keszitsTarolokat(memoriaTar());
        expect(t.jatszma.olvas().status).toBe('nincs');
    });
    it('minden helyi adat egyetlen művelettel törölhető', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        t.jatszma.ir(ujJatszma({ random: seededRandom(1) }));
        t.beallitasok.ir(ALAP_BEALLITASOK);
        t.tanulas.ir(URES_ELOREHALADAS);
        t.statisztika.ir(URES_STATISZTIKA);
        t.torolMindent();
        expect(t.jatszma.olvas().status).toBe('nincs');
        expect(t.beallitasok.olvas().status).toBe('nincs');
        expect(t.tanulas.olvas().status).toBe('nincs');
        expect(t.statisztika.olvas().status).toBe('nincs');
    });
    it('a tanulási előrehaladás külön is törölhető', () => {
        const tar = memoriaTar();
        const t = keszitsTarolokat(tar);
        t.beallitasok.ir(ALAP_BEALLITASOK);
        t.tanulas.ir(leckeTeljesitve(URES_ELOREHALADAS, 'lapertekek'));
        t.tanulas.torol();
        expect(t.tanulas.olvas().status).toBe('nincs');
        expect(t.beallitasok.olvas().status).toBe('ok');
    });
    it('elérhetetlen helyi tár esetén sem dob, csak jelzi', () => {
        const t = keszitsTarolokat(null);
        expect(t.elerheto).toBe(false);
        expect(t.jatszma.olvas().status).toBe('nem-elerheto');
        expect(t.jatszma.ir(ujJatszma({ random: seededRandom(1) })).status).toBe('nem-elerheto');
        expect(() => t.torolMindent()).not.toThrow();
    });
    it('a böngésző localStorage-ával is működik', () => {
        const t = keszitsTarolokat();
        expect(t.elerheto).toBe(true);
        expect(t.beallitasok.ir(ALAP_BEALLITASOK).status).toBe('ok');
        const olvasott = t.beallitasok.olvas();
        expect(olvasott.status === 'ok' && olvasott.adat.segitseg).toBe(true);
        expect(window.localStorage.getItem('kaszino.beallitasok')).toContain('"verzio":1');
    });
});
