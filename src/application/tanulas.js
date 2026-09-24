/**
 * Tanulási előrehaladás — E "Tanulási előrehaladás",
 * BR "A teljesített lecke oldja fel a következő tanulási lépést".
 *
 * A rekord külön törölhető a többi helyi adattól (`guided-learning` · Előrehaladás törlése).
 */
import { LECKEK } from '../content/leckek';
export const URES_ELOREHALADAS = {
    verzio: 1,
    teljesitettLeckek: [],
    igenybeVettSegitsegek: 0,
    segitsegNelkulBefejezettJatszmak: 0,
};
export function ervenyesElorehaladas(ertek) {
    if (typeof ertek !== 'object' || ertek === null)
        return null;
    const e = ertek;
    if (e.verzio !== 1)
        return null;
    if (!Array.isArray(e.teljesitettLeckek) ||
        !e.teljesitettLeckek.every((x) => typeof x === 'string'))
        return null;
    if (typeof e.igenybeVettSegitsegek !== 'number')
        return null;
    if (typeof e.segitsegNelkulBefejezettJatszmak !== 'number')
        return null;
    return {
        verzio: 1,
        teljesitettLeckek: e.teljesitettLeckek,
        igenybeVettSegitsegek: e.igenybeVettSegitsegek,
        segitsegNelkulBefejezettJatszmak: e.segitsegNelkulBefejezettJatszmak,
    };
}
export function leckeTeljesitve(elorehaladas, leckeId) {
    if (elorehaladas.teljesitettLeckek.includes(leckeId))
        return elorehaladas;
    return {
        ...elorehaladas,
        teljesitettLeckek: [...elorehaladas.teljesitettLeckek, leckeId],
    };
}
export function segitsegetKert(elorehaladas) {
    return { ...elorehaladas, igenybeVettSegitsegek: elorehaladas.igenybeVettSegitsegek + 1 };
}
export function jatszmaBefejezve(elorehaladas, segitsegVoltBekapcsolva) {
    if (segitsegVoltBekapcsolva)
        return elorehaladas;
    return {
        ...elorehaladas,
        segitsegNelkulBefejezettJatszmak: elorehaladas.segitsegNelkulBefejezettJatszmak + 1,
    };
}
/** Lineáris tanulási út: az előző lecke teljesítése oldja fel a következőt. */
export function leckeAllapota(elorehaladas, lecke) {
    if (elorehaladas.teljesitettLeckek.includes(lecke.id))
        return 'teljesitve';
    const elozo = LECKEK.find((l) => l.sorrend === lecke.sorrend - 1);
    if (!elozo)
        return 'elerheto';
    return elorehaladas.teljesitettLeckek.includes(elozo.id) ? 'elerheto' : 'zarolt';
}
export function kovetkezoElerhetoLecke(elorehaladas) {
    return [...LECKEK]
        .sort((a, b) => a.sorrend - b.sorrend)
        .find((l) => leckeAllapota(elorehaladas, l) === 'elerheto');
}
