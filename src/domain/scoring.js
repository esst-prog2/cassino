/**
 * Pontszámító — IF "Pontszámító", E "Pontbontás".
 *
 * Fedett specifikáció:
 * - BR "Klasszikus magyar 3+1 pontozás" / "Alternatív magyar 2+2 pontozás".
 * - BR "Többségi holtversenyért nem jár pont": kizárólag a kártyatöbbségre (26–26).
 *   Pikktöbbségi holtverseny nem állhat elő (13 pikk, páratlan) — nincs rá ág.
 * - E "Pontbontás": biztos pont az, amit a leosztás hátralévő részében már nem lehet elvenni;
 *   a kártyatöbbség 27 lapnál, a pikktöbbség 7 pikknél válik visszavonhatatlanná.
 */
import { KARO_10, PIKK_2, isAce, isSpade } from './cards';
import { GYOZELMI_KUSZOB, getProfile } from './profiles';
import { masikJatekos } from './types';
const KATEGORIA_CIMKE = {
    kartyatobbseg: 'Kártyatöbbség',
    pikktobbseg: 'Pikktöbbség',
    karo10: 'Káró 10',
    pikk2: 'Pikk 2',
    aszok: 'Ászok',
    tablak: 'Táblák',
};
export function osszesit(lapok) {
    let pikkszam = 0;
    let aszok = 0;
    let karo10 = false;
    let pikk2 = false;
    for (const lap of lapok) {
        if (isSpade(lap))
            pikkszam++;
        if (isAce(lap))
            aszok++;
        if (lap.id === KARO_10)
            karo10 = true;
        if (lap.id === PIKK_2)
            pikk2 = true;
    }
    return { lapszam: lapok.length, pikkszam, aszok, karo10, pikk2 };
}
function tobbsegiTetel(kategoria, sajat, ellenfel, suly, biztosKuszob, lezarult, egyseg) {
    const vezet = sajat > ellenfel;
    const holtverseny = sajat === ellenfel;
    const mar_eldolt = sajat >= biztosKuszob;
    const pont = lezarult ? (vezet ? suly : 0) : mar_eldolt ? suly : 0;
    const biztos = mar_eldolt || (lezarult && vezet);
    let reszletek;
    if (lezarult) {
        reszletek = holtverseny
            ? `${sajat}–${ellenfel} ${egyseg}: holtverseny, ezért nem jár pont`
            : vezet
                ? `${sajat}–${ellenfel} ${egyseg}: többség`
                : `${sajat}–${ellenfel} ${egyseg}: nincs többség`;
    }
    else if (mar_eldolt) {
        reszletek = `${sajat} ${egyseg}: a többség matematikailag eldőlt`;
    }
    else {
        reszletek = `${sajat} ${egyseg}: a többség még nem dőlt el`;
    }
    return { kategoria, cimke: KATEGORIA_CIMKE[kategoria], pont, biztos, reszletek };
}
function bontasEgyFelnek(jatekos, sajat, ellenfel, tablaszam, profil, lezarult) {
    const tetelek = [
        tobbsegiTetel('kartyatobbseg', sajat.lapszam, ellenfel.lapszam, profil.kartyatobbseg, 27, lezarult, 'lap'),
        tobbsegiTetel('pikktobbseg', sajat.pikkszam, ellenfel.pikkszam, profil.pikktobbseg, 7, lezarult, 'pikk'),
        {
            kategoria: 'karo10',
            cimke: KATEGORIA_CIMKE.karo10,
            pont: sajat.karo10 ? profil.karo10 : 0,
            biztos: sajat.karo10,
            reszletek: sajat.karo10 ? 'a káró 10 megszerezve' : 'nincs meg',
        },
        {
            kategoria: 'pikk2',
            cimke: KATEGORIA_CIMKE.pikk2,
            pont: sajat.pikk2 ? profil.pikk2 : 0,
            biztos: sajat.pikk2,
            reszletek: sajat.pikk2 ? 'a pikk 2 megszerezve' : 'nincs meg',
        },
        {
            kategoria: 'aszok',
            cimke: KATEGORIA_CIMKE.aszok,
            pont: sajat.aszok * profil.aszonkent,
            biztos: true,
            reszletek: `${sajat.aszok} ász`,
        },
        {
            kategoria: 'tablak',
            cimke: KATEGORIA_CIMKE.tablak,
            pont: tablaszam * profil.tablankent,
            biztos: true,
            reszletek: `${tablaszam} tábla`,
        },
    ];
    const osszesen = tetelek.reduce((a, t) => a + t.pont, 0);
    const biztos = tetelek.reduce((a, t) => a + (t.biztos ? t.pont : 0), 0);
    return {
        jatekos,
        tetelek,
        osszesen,
        biztos,
        lapszam: sajat.lapszam,
        pikkszam: sajat.pikkszam,
        tablaszam,
    };
}
export function pontoz(bemenet) {
    const profil = getProfile(bemenet.profil);
    const ember = osszesit(bemenet.gyujtott.ember);
    const gep = osszesit(bemenet.gyujtott.gep);
    return {
        ember: bonts('ember', ember, gep, bemenet, profil),
        gep: bonts('gep', gep, ember, bemenet, profil),
    };
}
function bonts(jatekos, sajat, ellenfel, bemenet, profil) {
    return bontasEgyFelnek(jatekos, sajat, ellenfel, bemenet.tablak[jatekos], profil, bemenet.leosztasLezarult);
}
/** Egy játékállapotból közvetlenül számított pontbontás. */
export function pontbontasAllapotbol(state, leosztasLezarult = state.fazis === 'pontozva' || state.fazis === 'jatszma-vege') {
    return pontoz({
        gyujtott: state.gyujtott,
        tablak: {
            ember: state.tablak.filter((t) => t.jatekos === 'ember').length,
            gep: state.tablak.filter((t) => t.jatekos === 'gep').length,
        },
        profil: state.profil,
        leosztasLezarult,
    });
}
/**
 * Halmozott biztos pont: a korábbi leosztások lezárt pontjai plusz a folyó leosztás
 * biztos pontjai. A győzelmi bemondás feltétele ezen a számon áll.
 *
 * Lezárt leosztásnál a leosztás pontjai már beépültek a játszmapontokba, ezért ott nem
 * számítjuk kétszer (`leosztasPontozva`).
 */
export function halmozottBiztosPont(state, jatekos) {
    if (state.leosztasPontozva)
        return state.jatszmaPontok[jatekos];
    const bontas = pontbontasAllapotbol(state);
    return state.jatszmaPontok[jatekos] + bontas[jatekos].biztos;
}
export function bemondhato(state, jatekos) {
    if (state.gyoztes !== null)
        return false;
    return halmozottBiztosPont(state, jatekos) >= GYOZELMI_KUSZOB;
}
export function ellenfelPont(state, jatekos) {
    return halmozottBiztosPont(state, masikJatekos(jatekos));
}
