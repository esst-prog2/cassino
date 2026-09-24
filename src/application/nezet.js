/**
 * Játékosnézet — E "Játékosnézet", IF "A gépi ellenfél döntési bemenete".
 *
 * A teljes játékállapot megszűrt, tisztességes vetülete. Nem tartalmazza az ellenfél
 * rejtett lapjait, a talon sorrendjét, sem a korábban látott vagy elvitt lapok
 * nyilvántartását: a gép nem számol lapot (9. döntés).
 */
import { masikJatekos, pontbontasAllapotbol } from '../domain';
function pontallas(state, jatekos) {
    const bontas = pontbontasAllapotbol(state, false)[jatekos];
    return {
        jatszmaPont: state.jatszmaPontok[jatekos],
        biztosPont: bontas.biztos,
        lapszam: bontas.lapszam,
        pikkszam: bontas.pikkszam,
        tablaszam: bontas.tablaszam,
    };
}
export function keszitsNezetet(state, jatekos) {
    const ellenfel = masikJatekos(jatekos);
    return {
        sajat: jatekos,
        kez: state.kezek[jatekos],
        asztal: state.asztal,
        profil: state.profil,
        pontallas: { sajat: pontallas(state, jatekos), ellenfel: pontallas(state, ellenfel) },
        talonMaradek: state.talon.length,
        ellenfelKezMeret: state.kezek[ellenfel].length,
        ellenfelKez: state.kezekFelfedve ? state.kezek[ellenfel] : null,
        kezekFelfedve: state.kezekFelfedve,
        tablaUtaniAkcio: state.fazis === 'tabla-utani-akcio',
    };
}
