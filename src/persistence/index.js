/**
 * A négy helyi rekord tárolói egy helyen. A rekordok egymástól függetlenül
 * olvashatók, írhatók és — a tanulási előrehaladás külön is — törölhetők.
 */
import { ervenyesBeallitasok, ervenyesElorehaladas } from '../application';
import { JATSZMA_MENTES_VERZIO, jatszmaMentesse, jatszmaVisszatoltes } from './jatszmaMentes';
import { bongeszoTar, torolMindenHelyiAdatot, verziozottTarolo } from './tarolo';
export * from './tarolo';
export * from './jatszmaMentes';
export const URES_STATISZTIKA = {
    verzio: 1,
    jatszottJatszmak: 0,
    nyertJatszmak: 0,
    osszesTabla: 0,
};
export function ervenyesStatisztika(ertek) {
    if (typeof ertek !== 'object' || ertek === null)
        return null;
    const s = ertek;
    if (s.verzio !== 1)
        return null;
    for (const mezo of ['jatszottJatszmak', 'nyertJatszmak', 'osszesTabla']) {
        if (typeof s[mezo] !== 'number' || s[mezo] < 0)
            return null;
    }
    return {
        verzio: 1,
        jatszottJatszmak: s.jatszottJatszmak,
        nyertJatszmak: s.nyertJatszmak,
        osszesTabla: s.osszesTabla,
    };
}
export function keszitsTarolokat(tar = bongeszoTar()) {
    return {
        elerheto: tar !== null,
        jatszma: verziozottTarolo(tar, {
            tipus: 'jatszma',
            aktualisVerzio: JATSZMA_MENTES_VERZIO,
            ellenorzo: jatszmaVisszatoltes,
            szerializalo: jatszmaMentesse,
        }),
        beallitasok: verziozottTarolo(tar, {
            tipus: 'beallitasok',
            aktualisVerzio: 1,
            ellenorzo: ervenyesBeallitasok,
        }),
        tanulas: verziozottTarolo(tar, {
            tipus: 'tanulas',
            aktualisVerzio: 1,
            ellenorzo: ervenyesElorehaladas,
        }),
        statisztika: verziozottTarolo(tar, {
            tipus: 'statisztika',
            aktualisVerzio: 1,
            ellenorzo: ervenyesStatisztika,
        }),
        torolMindent: () => torolMindenHelyiAdatot(tar),
    };
}
