/** Determinisztikus játékállapot beültetése a helyi tárba, betöltés előtt. */
export async function ultessMentest(page, adat, verzio = 1) {
    await page.addInitScript(([kulcs, rekord]) => {
        window.localStorage.setItem(kulcs, JSON.stringify(rekord));
    }, ['kaszino.jatszma', { verzio, adat }]);
}
export async function ultessBeallitasokat(page, beallitasok) {
    await page.addInitScript(([kulcs, rekord]) => {
        window.localStorage.setItem(kulcs, JSON.stringify(rekord));
    }, ['kaszino.beallitasok', { verzio: 1, adat: { verzio: 1, ...beallitasok } }]);
}
const SZINEK = ['P', 'K', 'R', 'T'];
export function teljesPakli() {
    return SZINEK.flatMap((szin) => Array.from({ length: 13 }, (_, i) => `${szin}${i + 1}`));
}
/** 52 lapos, konzisztens mentés: a maradék a gép gyűjtöttjébe vagy a talonba kerül. */
export function mentes(leiras) {
    const emberGyujtott = leiras.emberGyujtott ?? [];
    const hasznalt = new Set([
        ...leiras.emberKez,
        ...leiras.gepKez,
        ...leiras.asztal,
        ...emberGyujtott,
    ]);
    const maradek = teljesPakli().filter((id) => !hasznalt.has(id));
    return {
        profil: leiras.profil ?? '3+1',
        jatszmaPontok: { ember: 0, gep: 0 },
        leosztasSorszam: 1,
        talon: leiras.talonUres ? [] : maradek,
        kezek: { ember: leiras.emberKez, gep: leiras.gepKez },
        asztal: leiras.asztal,
        gyujtott: { ember: emberGyujtott, gep: leiras.talonUres ? maradek : [] },
        tablak: Array.from({ length: leiras.tablakEmber ?? 0 }, (_, i) => ({
            jatekos: 'ember',
            akcioSorszam: i + 1,
        })),
        soronLevo: 'ember',
        utolsoUto: 'ember',
        leosztasKezdo: 'ember',
        fazis: 'normal-akcio',
        leosztasPontozva: false,
        tablaUtan: null,
        kezekFelfedve: false,
        akcioSzamlalo: 0,
        gyoztes: null,
    };
}
