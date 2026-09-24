/**
 * Verziózott helyi adattár — IF "Verziózott helyi adattár", E "Helyi mentés",
 * SM "A helyi mentés állapotai".
 *
 * Négy különálló, verziózott JSON-rekord a böngésző helyi tárában: aktív játszma,
 * beállítások, tanulási előrehaladás, statisztika. Az adat nem hagyja el a készüléket.
 * Ismeretlen vagy sérült verziónál részleges állapot NEM kerül alkalmazásra.
 */
export const REKORD_TIPUSOK = ['jatszma', 'beallitasok', 'tanulas', 'statisztika'];
export const KULCS_ELOTAG = 'kaszino';
export function kulcs(tipus) {
    return `${KULCS_ELOTAG}.${tipus}`;
}
/** A böngésző helyi tára, ha elérhető. Privát módban a hozzáférés dobhat. */
export function bongeszoTar() {
    try {
        const tar = globalThis.localStorage;
        if (!tar)
            return null;
        const proba = `${KULCS_ELOTAG}.proba`;
        tar.setItem(proba, '1');
        tar.removeItem(proba);
        return tar;
    }
    catch {
        return null;
    }
}
/** Memóriabeli tartalék, ha a helyi tár nem elérhető (privát mód, kvótahiba). */
export function memoriaTar() {
    const map = new Map();
    return {
        getItem: (k) => map.get(k) ?? null,
        setItem: (k, v) => void map.set(k, v),
        removeItem: (k) => void map.delete(k),
    };
}
export function verziozottTarolo(tar, opciok) {
    const olvas = () => {
        if (!tar) {
            return { status: 'nem-elerheto', ok: 'A böngésző helyi tára nem érhető el.' };
        }
        let nyers;
        try {
            nyers = tar.getItem(kulcs(opciok.tipus));
        }
        catch (hiba) {
            return { status: 'nem-elerheto', ok: String(hiba) };
        }
        if (nyers === null)
            return { status: 'nincs' };
        let rekord;
        try {
            rekord = JSON.parse(nyers);
        }
        catch {
            return { status: 'nem-kompatibilis', ok: 'A mentés tartalma sérült.' };
        }
        if (typeof rekord !== 'object' || rekord === null) {
            return { status: 'nem-kompatibilis', ok: 'A mentés szerkezete ismeretlen.' };
        }
        const { verzio, adat } = rekord;
        if (verzio !== opciok.aktualisVerzio) {
            return {
                status: 'nem-kompatibilis',
                ok: `A mentés verziója (${String(verzio)}) nem tölthető be biztonságosan.`,
            };
        }
        const ellenorzott = opciok.ellenorzo(adat);
        if (ellenorzott === null) {
            return { status: 'nem-kompatibilis', ok: 'A mentés nem felel meg a sémának.' };
        }
        return { status: 'ok', adat: ellenorzott };
    };
    const ir = (adat) => {
        if (!tar)
            return { status: 'nem-elerheto', ok: 'A helyi tár nem érhető el.' };
        try {
            const tarolando = opciok.szerializalo ? opciok.szerializalo(adat) : adat;
            const rekord = { verzio: opciok.aktualisVerzio, adat: tarolando };
            tar.setItem(kulcs(opciok.tipus), JSON.stringify(rekord));
            return { status: 'ok' };
        }
        catch (hiba) {
            return { status: 'nem-elerheto', ok: String(hiba) };
        }
    };
    const torol = () => {
        try {
            tar?.removeItem(kulcs(opciok.tipus));
        }
        catch {
            // A törlés hibája nem teheti használhatatlanná az alkalmazást.
        }
    };
    return { elerheto: tar !== null, olvas, ir, torol };
}
/** Minden helyi adat törlése egyetlen megerősített művelettel. */
export function torolMindenHelyiAdatot(tar) {
    if (!tar)
        return;
    for (const tipus of REKORD_TIPUSOK) {
        try {
            tar.removeItem(kulcs(tipus));
        }
        catch {
            // folytatjuk a többi rekorddal
        }
    }
}
